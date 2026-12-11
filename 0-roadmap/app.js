(() => {
  "use strict";
  const config = window.STUDY_LAB;
  const lessons = config.lessons;
  const KEY = "study-lab:" + config.id + ":v1";
  const DEFAULT_WIDTH = 280;
  const $ = id => document.getElementById(id);
  const main = $("main"), workspace = $("workspace"), handle = $("resize-handle");
  const mobile = matchMedia("(max-width:700px)");
  const defaultState = () => ({schema:1, completed:{}, homework:{}, notes:{}, last:lessons[0]?.id || null, sidebarWidth:DEFAULT_WIDTH, collapsed:false, mobileCollapsed:true});
  let storageAvailable = true, state = defaultState(), filter = "all", activeId = state.last;
  let expanded = new Set(), toastTimer, scrollFrame, programmaticUntil = 0;
  const validId = id => typeof id === "string" && lessons.some(l => l.id === id);
  const safeMap = (value, predicate) => Object.fromEntries(
    Object.entries(value && typeof value === "object" && !Array.isArray(value) ? value : {})
      .filter(([k,v]) => /^[a-zA-Z0-9_-]{1,128}$/.test(k) && predicate(v))
  );
  function normalize(input) {
    const d = defaultState();
    if (!input || typeof input !== "object") return d;
    return {...d,
      completed:safeMap(input.completed, v=>typeof v==="boolean"),
      homework:safeMap(input.homework,v=>["todo","hold","done"].includes(v)),
      notes:safeMap(input.notes,v=>typeof v==="string"),
      last:validId(input.last)?input.last:d.last,
      sidebarWidth:Number.isFinite(input.sidebarWidth)?Math.max(200,Math.min(500,input.sidebarWidth)):d.sidebarWidth,
      collapsed:typeof input.collapsed==="boolean"?input.collapsed:d.collapsed,
      mobileCollapsed:typeof input.mobileCollapsed==="boolean"?input.mobileCollapsed:d.mobileCollapsed
    };
  }
  try { state=normalize(JSON.parse(localStorage.getItem(KEY)||"null")); } catch(e) { storageAvailable=false; }
  activeId=state.last;
  function save() {
    try { localStorage.setItem(KEY,JSON.stringify(state)); storageAvailable=true; $("save-status").textContent="자동 저장 완료"; }
    catch(e){ storageAvailable=false; $("save-status").textContent="저장 불가 · JSON 백업을 내보내세요"; }
  }
  if(!storageAvailable) $("save-status").textContent="저장 불가 · JSON 백업을 내보내세요";
  function toast(message) {
    clearTimeout(toastTimer); $("toast").textContent=message; $("toast").classList.add("show");
    toastTimer=setTimeout(()=>$("toast").classList.remove("show"),3000);
  }
  const el=(tag,cls,txt)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(txt!==undefined)node.textContent=txt;return node;};
  function renderMath(tex,display) {
    const node=el(display?"div":"span",display?"math-display":"math-inline");
    try { window.katex.render(tex.trim(),node,{displayMode:display,throwOnError:true,strict:"ignore",output:"htmlAndMathml"}); }
    catch(e){node.textContent=tex;node.classList.add("math-fallback");console.error("Math render failed",tex,e);}
    return node;
  }
  function renderInline(text, node) {
    const re=/\\\(([\s\S]*?)\\\)|\*\*([\s\S]*?)\*\*/g;
    let last=0, match;
    while ((match=re.exec(text))) {
      node.append(document.createTextNode(text.slice(last,match.index)));
      if(match[1]!==undefined) node.append(renderMath(match[1],false));
      else {const strong=el("strong");renderInline(match[2],strong);node.append(strong);}
      last=re.lastIndex;
    }
    node.append(document.createTextNode(text.slice(last)));
  }
  function rich(text) {
    const box=el("div","rich");
    const re=/\\\[([\s\S]*?)\\\]/g;
    let last=0,match;
    function plain(s) { for(const line of s.split(/\n+/)){if(line.trim()){const p=el("p");renderInline(line.trim(),p);box.append(p);}}}
    while((match=re.exec(text))){plain(text.slice(last,match.index));box.append(renderMath(match[1],true));last=re.lastIndex;}
    plain(text.slice(last));return box;
  }
  const completedCount=()=>lessons.filter(l=>state.completed[l.id]).length;
  const currentLessons=()=>filter==="all"?lessons:lessons.filter(l=>!state.completed[l.id]);
  function updateProgress() {
    const count=completedCount(), total=lessons.length, percent=total?Math.round(count/total*100):0;
    $("top-count").textContent=count+" / "+total+" 완료";$("top-percent").textContent=percent+"%";
    $("sidebar-percent").textContent=percent+"%";$("sidebar-count").textContent=count+" / "+total+"개 학습 완료";
    $("progress-fill").style.width=percent+"%";$("progress-track").setAttribute("aria-valuenow",percent);
    $("lesson-count").textContent=currentLessons().length;
    $("hero-count").textContent=total+"개 단원";
  }
  function renderNav() {
    const nav=$("nav");nav.replaceChildren();
    currentLessons().forEach(l=>{
      const index=lessons.indexOf(l)+1, done=!!state.completed[l.id];
      const btn=el("button","nav-item"+(l.id===activeId?" active":"")+(done?" complete":""));
      btn.dataset.id=l.id;btn.setAttribute("aria-label",index+". "+l.title+(done?" (완료)":" (미완료)"));
      if(l.id===activeId)btn.setAttribute("aria-current","location");
      btn.append(el("span","number",String(index).padStart(2,"0")),el("span","nav-title",l.title),el("span","nav-check",done?"✓":""));
      btn.addEventListener("click",()=>jump(l.id));
      const row=el("div","nav-row");
      const toggle=el("button","nav-completion",done?"✓":"○");toggle.type="button";
      toggle.setAttribute("aria-label",l.title+(done?" 완료 해제":" 완료 표시"));
      toggle.setAttribute("aria-pressed",String(done));
      toggle.addEventListener("click",()=>{
        state.completed[l.id]=!state.completed[l.id];save();renderCards();renderNav();updateProgress();renderHomework();
      });
      row.append(btn,toggle);nav.append(row);
    });
    if(!nav.children.length)nav.append(el("p","muted",lessons.length?"모든 단원을 완료했어요.":"아직 학습 단원이 없습니다."));
  }
  function setActive(id,persist=true) {
    if(!validId(id))return;
    activeId=id;
    if(persist && state.last!==id){state.last=id;save();}
    for(const btn of $("nav").querySelectorAll(".nav-item")){
      const selected=btn.dataset.id===id;btn.classList.toggle("active",selected);
      if(selected)btn.setAttribute("aria-current","location");else btn.removeAttribute("aria-current");
    }
  }
  function setFold(id,kind,open) {
    const key=id+":"+kind, btn=$("button-"+key), content=$("content-"+key);
    if(open)expanded.add(key);else expanded.delete(key);
    if(btn && content){btn.setAttribute("aria-expanded",String(open));btn.querySelector(".fold-hint-text").textContent=open?"접기":"펼치기";content.hidden=!open;}
  }
  function foldSection(lesson,kind,label,text) {
    const key=lesson.id+":"+kind, sec=el("section","section section-box "+kind);
    const btn=el("button","fold-header");btn.id="button-"+key;
    btn.append(el("span","",label));
    const hint=el("span","fold-hint");hint.append(el("span","fold-hint-text","펼치기"),el("span","chevron"));btn.append(hint);
    const body=el("div","fold-content");body.id="content-"+key;
    body.append(rich(text));
    btn.setAttribute("aria-controls",body.id);btn.setAttribute("aria-expanded",String(expanded.has(key)));
    body.hidden=!expanded.has(key);hint.firstChild.textContent=body.hidden?"펼치기":"접기";
    btn.addEventListener("click",()=>setFold(lesson.id,kind,!expanded.has(key)));
    sec.append(btn,body);return sec;
  }
  function section(cls,title,content){
    const sec=el("section","section "+cls);sec.append(el("h3","",title),rich(content));return sec;
  }
  function card(lesson) {
    const index=lessons.indexOf(lesson)+1, done=!!state.completed[lesson.id];
    const article=el("article","card"+(done?" completed":""));article.id="lesson-"+lesson.id;article.dataset.lessonId=lesson.id;
    const heading=el("div","card-heading"), title=el("div","card-title-wrap");
    heading.append(el("div","unit-number",String(index).padStart(2,"0")));
    title.append(el("div","eyebrow","EXERCISE "+String(index).padStart(2,"0")+"  ·  "+lesson.stage),el("h2","",lesson.title),el("p","lesson-goal",lesson.goal));
    heading.append(title);
    const label=el("label","complete-toggle"), check=el("input");
    check.type="checkbox";check.checked=done;check.setAttribute("aria-label",lesson.title+" 학습 완료");
    const labelText=el("span","",done?"학습 완료됨":"학습 완료");
    label.append(check,labelText);heading.append(label);article.append(heading);
    check.addEventListener("change",()=>{
      state.completed[lesson.id]=check.checked;save();updateProgress();renderNav();
      if(filter==="incomplete"&&check.checked){
        const next=currentLessons().find(l=>lessons.indexOf(l)>lessons.indexOf(lesson))||currentLessons()[0];
        renderCards();if(next)jump(next.id,false);else main.scrollTop=0;
      }else{article.classList.toggle("completed",check.checked);labelText.textContent=check.checked?"학습 완료됨":"학습 완료";}
      toast(check.checked?"학습 완료로 기록했어요.":"학습 완료 표시를 해제했어요.");
    });
    article.append(section("exercise","Exercise",lesson.exercise),foldSection(lesson,"solution","Solution",lesson.solution),section("section-box theory","Def. / Thm.",lesson.theory),foldSection(lesson,"proof","Pf.",lesson.proof),section("key","핵심",lesson.key));
    const notes=el("section","notes"), noteHeading=el("div","note-heading"), noteTitle=el("div","note-title","개인 학습 메모"), noteStatus=el("span","note-status",state.notes[lesson.id]?"저장됨":"자동 저장");
    noteHeading.append(noteTitle,noteStatus);
    const textarea=el("textarea");textarea.setAttribute("aria-label",lesson.title+" 개인 학습 메모");
    textarea.placeholder="이해하지 못한 부분, 증명에서 막힌 부분, 추가 배경지식 또는 복습할 내용을 기록하세요.";
    textarea.value=state.notes[lesson.id]||"";
    textarea.addEventListener("input",()=>{state.notes[lesson.id]=textarea.value;save();noteStatus.textContent=storageAvailable?"저장됨":"저장 실패";});
    notes.append(noteHeading,textarea);article.append(notes);
    const bottom=el("button","finish-lesson",done?"완료 표시 해제":"학습 완료 체크");bottom.type="button";
    bottom.addEventListener("click",()=>{check.checked=!check.checked;check.dispatchEvent(new Event("change"));});
    check.addEventListener("change",()=>{bottom.textContent=check.checked?"완료 표시 해제":"학습 완료 체크";renderHomework();});
    article.append(bottom);return article;
  }
  function renderCards() {
    const cards=$("cards");cards.replaceChildren();
    const list=currentLessons();
    if(list.length) {const frag=document.createDocumentFragment();list.forEach(l=>frag.append(card(l)));cards.append(frag);}
    else if(!lessons.length){const empty=el("div","empty");empty.append(el("h2","","새로운 커리큘럼을 기다리고 있어요."),el("p","","이 사이트는 공통 템플릿입니다. 새 사이트를 Remix한 뒤 curriculum.js에 학습 내용을 채우면 바로 학습을 시작할 수 있어요."),el("p","","디자인, 목차, 진도, 메모, 수식 렌더링은 그대로 재사용됩니다."));cards.append(empty);}
    else {const empty=el("div","empty");empty.append(el("h2","","모든 학습을 완료했어요!"),el("p","","전체 단원에서 복습하거나 완료 표시를 해제할 수 있어요."));const button=el("button","","전체 단원 보기");button.addEventListener("click",()=>setFilter("all"));empty.append(button);cards.append(empty);}
  }
  function setFilter(value,move=true) {
    filter=value;
    $("filter-all").classList.toggle("active",filter==="all");$("filter-all").setAttribute("aria-pressed",String(filter==="all"));
    $("filter-incomplete").classList.toggle("active",filter==="incomplete");$("filter-incomplete").setAttribute("aria-pressed",String(filter==="incomplete"));
    const list=currentLessons();if(!list.some(l=>l.id===activeId)&&list.length)activeId=list[0].id;
    renderCards();renderNav();updateProgress();
    if(move&&list.length)jump(activeId,false);else if(move)main.scrollTop=0;
  }
  function jump(id,closeDrawer=true) {
    if(!validId(id))return;
    if(!currentLessons().some(l=>l.id===id))setFilter("all",false);
    setActive(id);state.last=id;save();
    programmaticUntil=performance.now()+450;
    const target=$("lesson-"+id);
    if(target)target.scrollIntoView({block:"start",behavior:"instant"});
    if(closeDrawer&&mobile.matches&&!isCollapsed())setCollapsed(true);
  }
  function observeScroll() {
    if(scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;if(performance.now()<programmaticUntil)return;
      const cards=[...$("cards").querySelectorAll(".card")];if(!cards.length)return;
      const threshold=main.getBoundingClientRect().top+Math.min(180,main.clientHeight*.3);
      let candidate=cards[0];
      for(const c of cards){if(c.getBoundingClientRect().top<=threshold)candidate=c;else break;}
      // Do not replace a previously saved position merely because the top intro is displayed on load.
      if(main.scrollTop>0)setActive(candidate.dataset.lessonId);
    });
  }
  main.addEventListener("scroll",observeScroll,{passive:true});
  $("resume").addEventListener("click",()=>jump(validId(state.last)?state.last:(lessons.find(l=>!state.completed[l.id])||lessons[0])?.id));
  $("filter-all").addEventListener("click",()=>setFilter("all"));
  $("filter-incomplete").addEventListener("click",()=>setFilter("incomplete"));
  $("expand-all").addEventListener("click",()=>lessons.forEach(l=>["solution","proof"].forEach(k=>setFold(l.id,k,true))));
  $("collapse-all").addEventListener("click",()=>lessons.forEach(l=>["solution","proof"].forEach(k=>setFold(l.id,k,false))));
  function isCollapsed(){return mobile.matches?state.mobileCollapsed:state.collapsed;}
  function maxWidth(){return Math.max(200,Math.min(500,mobile.matches?window.innerWidth*.88:window.innerWidth-340));}
  function syncSidebar(){
    const collapsed=isCollapsed();const width=Math.min(maxWidth(),state.sidebarWidth);
    workspace.style.setProperty("--sidebar-width",collapsed?"0px":width+"px");
    workspace.classList.toggle("collapsed",collapsed);
    $("sidebar").inert=collapsed;$("sidebar").setAttribute("aria-hidden",String(collapsed));
    $("sidebar-toggle").setAttribute("aria-expanded",String(!collapsed));
    const label=collapsed?"목차 펼치기":"목차 접기";
    $("sidebar-toggle").setAttribute("aria-label",label);$("sidebar-toggle").title=label;
    $("backdrop").hidden=collapsed||!mobile.matches;handle.setAttribute("aria-valuenow",String(collapsed?0:Math.round(width)));handle.setAttribute("aria-valuemax",String(Math.round(maxWidth())));
  }
  function setCollapsed(value,persist=true){if(mobile.matches)state.mobileCollapsed=value;else state.collapsed=value;syncSidebar();if(persist)save();}
  $("sidebar-toggle").addEventListener("click",()=>setCollapsed(!isCollapsed()));
  $("backdrop").addEventListener("click",()=>setCollapsed(true));
  mobile.addEventListener("change",syncSidebar);window.addEventListener("resize",syncSidebar);
  let drag=null;
  handle.addEventListener("pointerdown",e=>{
    if(e.button!==0||drag)return;
    e.preventDefault();handle.setPointerCapture(e.pointerId);
    drag={pointer:e.pointerId,start:e.clientX,width:isCollapsed()?0:Math.min(state.sidebarWidth,maxWidth()),moved:false};
    handle.classList.add("dragging");document.body.classList.add("dragging");
  });
  handle.addEventListener("pointermove",e=>{
    if(!drag||e.pointerId!==drag.pointer)return;
    const delta=e.clientX-drag.start;if(Math.abs(delta)>3)drag.moved=true;if(!drag.moved)return;
    const w=drag.width+delta;
    if(w<100){setCollapsed(true,false);}
    else{state.sidebarWidth=Math.round(Math.max(200,Math.min(maxWidth(),w)));setCollapsed(false,false);}
  });
  function endDrag(e){if(!drag||e.pointerId!==drag.pointer)return;drag=null;handle.classList.remove("dragging");document.body.classList.remove("dragging");save();}
  handle.addEventListener("pointerup",endDrag);handle.addEventListener("pointercancel",endDrag);handle.addEventListener("lostpointercapture",endDrag);
  handle.addEventListener("dblclick",()=>{state.sidebarWidth=DEFAULT_WIDTH;setCollapsed(false);});
  handle.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End","Enter"].includes(e.key))return;
    e.preventDefault();if(e.key==="Home")setCollapsed(true);else if(e.key==="Enter"||e.key==="End"){state.sidebarWidth=DEFAULT_WIDTH;setCollapsed(false);}
    else if(e.key==="ArrowLeft"){if(state.sidebarWidth<=210)setCollapsed(true);else{state.sidebarWidth-=20;setCollapsed(false);}}else{if(isCollapsed())state.sidebarWidth=DEFAULT_WIDTH;else state.sidebarWidth=Math.min(maxWidth(),state.sidebarWidth+20);setCollapsed(false);}
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&mobile.matches&&!isCollapsed())setCollapsed(true);});
  $("export").addEventListener("click",()=>{
    const payload={...state,app:config.id,exportedAt:new Date().toISOString()};
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
    const a=el("a");a.href=url;a.download=config.id+"-progress-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("학습 데이터를 내보냈어요.");
  });
  $("import").addEventListener("click",()=>$("import-file").click());
  $("import-file").addEventListener("change",async e=>{
    const file=e.target.files[0];e.target.value="";if(!file)return;
    try{
      if(file.size>10000000)throw Error("파일이 너무 큽니다.");
      const input=JSON.parse(await file.text());
      if(!input||input.schema!==1||input.app!==config.id||typeof input.completed!=="object"||typeof input.notes!=="object")throw Error("이 Study Lab의 백업 파일이 아닙니다.");
      if(!confirm("백업에 포함된 진도와 메모를 불러올까요? 같은 단원의 기록은 백업 내용으로 변경됩니다."))return;
      const loaded=normalize(input);
      state={...state,...loaded,completed:{...state.completed,...loaded.completed},homework:{...state.homework,...loaded.homework},notes:{...state.notes,...loaded.notes}};
      activeId=state.last;save();syncSidebar();setFilter("all",false);renderHomework();jump(activeId);toast("진도와 메모를 불러왔어요.");
    }catch(err){toast("불러올 수 없습니다. "+err.message);}
  });
  function applyConfig(){
    document.title=config.pageTitle;
    document.querySelector('meta[name="description"]').content=config.description;
    $("brand-subject").textContent=config.subjectLabel;
    $("sidebar-title").textContent=config.sidebarTitle;
    $("sidebar-description").textContent=config.sidebarDescription;
    $("hero-title").replaceChildren(document.createTextNode(config.heroTitle),el("span","",config.heroSubtitle));
    $("hero-description").textContent=config.description;
    const flow=$("roadmap-flow");flow.replaceChildren();
    config.roadmap.forEach((step,index)=>{if(index)flow.append(el("b","","·"));flow.append(el("span","",step));});
    $("roadmap-insight").textContent=config.insight;
    $("footer-subject").textContent=config.subjectLabel;
    if(!lessons.length)for(const id of ["resume","filter-all","filter-incomplete","expand-all","collapse-all"])$(id).disabled=true;
  }
  const allProblems=config.groups.flatMap(g=>g.problems.map(p=>({group:g.id,p})));
  const levelNames={easy:"쉬움",medium:"보통",hard:"어려움"}, statusNames={todo:"미착수",hold:"보류",done:"완료"};
  let hwFilter="all", hwGroup="all";
  const hwStatus=id=>state.homework[id]||"todo";
  const problemLabel=id=>id.toUpperCase();
  function problemJump(id){hwFilter="all";hwGroup="all";renderHomework();$(id)?.scrollIntoView({block:"center",behavior:"smooth"});$(id)?.querySelector("select")?.focus({preventScroll:true});}
  function makeButton(label,fn,cls=""){const b=el("button",cls,label);b.type="button";b.addEventListener("click",fn);return b;}
  function renderHomework(){
    const panel=$("homework-panel");panel.replaceChildren();
    const completed=allProblems.filter(({p})=>hwStatus(p[0])==="done").length;
    const held=allProblems.filter(({p})=>hwStatus(p[0])==="hold").length;
    const head=el("div","hw-heading");
    const title=el("div");title.append(el("div","eyebrow","PROBLEM TRACKER"),el("h2","","숙제 25문제 · 진도 관리"),el("p","muted","각 문제의 난이도와 선행 개념을 확인하고, 막히면 보류로 바꾸세요."));
    const stat=el("div","hw-stat");stat.append(el("strong","",completed+" / 25"),el("span","",held+"개 보류"));head.append(title,stat);panel.append(head);
    const progress=el("div","progress-track");const fill=el("div","hw-fill");fill.style.width=(completed/25*100)+"%";progress.append(fill);panel.append(progress);
    const next=allProblems.filter(({p})=>hwStatus(p[0])==="todo").sort((a,b)=>{
      const score={easy:0,medium:1,hard:2};
      return a.p[3]-b.p[3]||score[a.p[2]]-score[b.p[2]];
    })[0];
    const n=el("div","next-box");const nt=el("div");nt.append(el("strong","","다음 추천"),el("p","",next?problemLabel(next.p[0])+" · "+next.p[1]:held?"미착수 문제를 끝냈어요. 보류 문제를 다시 확인하세요.":"25문제를 모두 완료했어요."));
    n.append(nt);if(next)n.append(makeButton("이 문제 보기",()=>problemJump(next.p[0]),"primary"));panel.append(n);
    const controls=el("div","hw-controls");
    const filters=el("div","filters");for(const [value,label] of [["all","전체"],["easy","쉬운 문제"],["unfinished","미완료"],["hold","보류"]]){const b=makeButton(label,()=>{hwFilter=value;renderHomework();},hwFilter===value?"active":"");b.setAttribute("aria-pressed",String(hwFilter===value));filters.append(b);}
    const select=el("select","hw-select");select.setAttribute("aria-label","숙제 번호 필터");
    for(const [v,label] of [["all","모든 HW"],...config.groups.map(g=>[g.id,g.id.toUpperCase()])]){const o=el("option","",label);o.value=v;select.append(o);}select.value=hwGroup;select.addEventListener("change",()=>{hwGroup=select.value;renderHomework();});
    controls.append(filters,select);panel.append(controls);
    let count=0;
    for(const group of config.groups){
      if(hwGroup!=="all"&&hwGroup!==group.id)continue;
      const list=group.problems.filter(p=>hwFilter==="all"||hwFilter==="easy"&&p[2]==="easy"||hwFilter==="unfinished"&&hwStatus(p[0])!=="done"||hwFilter==="hold"&&hwStatus(p[0])==="hold");
      if(!list.length)continue;count+=list.length;
      const section=el("section","hw-group");const gh=el("div","hw-group-head");gh.append(el("h3","",group.title),el("span","",group.problems.filter(p=>hwStatus(p[0])==="done").length+"/5 완료"));section.append(gh,el("p","hw-desc",group.desc));
      for(const p of list){
        const [id,name,level,round,prereq,tip,refs]=p;const row=el("div","hw-row "+hwStatus(id));row.id=id;
        const content=el("div","hw-content");const top=el("div","hw-row-top");top.append(el("strong","hw-id",problemLabel(id)),el("span","badge "+level,levelNames[level]),el("span","round-label",round+"회차"));content.append(top,el("h4","",name),el("p","prereq","선행: "+prereq),el("p","hw-tip",tip));
        if(refs.length){const links=el("div","lesson-links");for(const ref of refs){const l=lessons.find(x=>x.id===ref);if(l){const b=makeButton((state.completed[ref]?"✓ ":"")+l.title,()=>jump(ref),"lesson-link");links.append(b);}}content.append(links);}
        const status=el("select","hw-status");status.setAttribute("aria-label",problemLabel(id)+" 학습 상태");for(const [value,label] of Object.entries(statusNames)){const o=el("option","",label);o.value=value;status.append(o);}status.value=hwStatus(id);status.addEventListener("change",()=>{state.homework[id]=status.value;save();renderHomework();toast(problemLabel(id)+" · "+statusNames[status.value]);});
        row.append(content,status);section.append(row);
      }panel.append(section);
    }
    if(!count)panel.append(el("p","hw-empty","이 조건의 문제가 없어요. 필터를 변경하세요."));
    $("hw-overview-nav").textContent="숙제 진도 · "+completed+"/25";
  }
  function renderStrategy(){
    const host=$("strategy-panel");host.innerHTML=`<div class="eyebrow">DEPENDENCY MAP</div><h2>어디를 깊게 공부할까?</h2>
      <div class="dependency-grid">
        <div class="dep branch-primary"><b>HW4 · 선형대수</b><p>선형변환·행렬 / Kernel·가역성</p><span>진단만 먼저</span></div>
        <div class="dep branch-primary"><b>HW5 · 다변수 미분</b><p>일차 근사 / Jacobian / Chain rule / MVT</p><span>가장 깊게</span></div>
        <div class="dep branch-primary"><b>HW6 → HW7</b><p>역함수 정리 → 음함수 정리</p><span>정리 적용부터</span></div>
        <div class="dep"><b>HW8-1 · Rank</b><p>HW4 Rank + HW5 Jacobian</p><span>계산·치역</span></div>
        <div class="dep"><b>HW8-2 · Projection</b><p>HW4 + Thm 9.32의 선형 구성</p><span>필요할 때만</span></div>
        <div class="dep"><b>HW8-3~5 · Determinant</b><p>HW4 선형대수, 열별 선형성</p><span>독립 핵심</span></div>
        <div class="dep"><b>HW5-5 · Fixed point</b><p>Compactness; IFT 증명과 연결</p><span>독립 가지</span></div>
        <div class="dep"><b>HW6-1 · 역함수 계산</b><p>기본 대수만 필요</p><span>지금 바로</span></div>
      </div>
      <div class="strategy-note"><strong>학습 깊이를 정하는 기준</strong><ol><li><b>공통 도구</b>가 막힌다면 배경의 배경까지 공부한다. (미분의 정의, Jacobian, 가역성, chain rule)</li><li><b>특정 문제의 기술</b>에서만 막히면 당장 깊게 파기보다 보류하고 다른 문제로 이동한다.</li><li><b>정리 적용</b>과 <b>정리 증명</b>을 구분한다. 먼저 가정·결론·반례를 익힌다. 증명 범위라면 수축원리와 MVT를 연결한다.</li></ol></div>
      <h3>회차별 목표</h3><div class="rounds"><div><b>1회차 · 빠른 완주</b><p>HW4-1·2·3·5, HW6-1, HW5-4·2, HW5-5(1)</p></div><div><b>2회차 · 적용·계산</b><p>HW4-4, HW6-2~5, HW7-1·2·5, HW8-1·4·5</p></div><div><b>3회차 · 증명·심화</b><p>HW5-1·3·5(2)(3), HW7-3·4, HW8-2·3</p></div></div>
      <p class="scope-note">출처: MAS242 HW #4–8 (2026), Lecture Notes 9–18, Rudin Ch. 9. 난이도와 우선순위는 선형대수 복습 상태에 맞춘 학습 추천이며 시험 출제 비중을 뜻하지 않는다. HW5-5는 세 부분을 모두 풀었을 때 완료 체크.</p>
      <h3>기존 Study Labs</h3><p class="muted">추가 배경지식이 필요한 경우에만 해당 랩으로 돌아가자.</p>`;
    const links=el("div","lab-links");
    for(const lab of config.labs){const a=el("a","lab-link",lab.title);a.href=lab.url;a.target="_blank";a.rel="noopener noreferrer";links.append(a);}host.append(links);
  }
  $("hw-overview-nav").addEventListener("click",()=>{$("homework-panel").scrollIntoView({block:"start"});if(mobile.matches)setCollapsed(true);});
  applyConfig();renderStrategy();renderCards();renderNav();updateProgress();renderHomework();syncSidebar();
})();
