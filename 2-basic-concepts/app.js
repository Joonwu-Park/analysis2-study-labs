(() => {
  "use strict";
  const config = window.STUDY_LAB;
  const lessons = config.lessons;
  const KEY = "github-pages:analysis2-study-labs:" + config.id + ":v1";
  const DEFAULT_WIDTH = 280;
  const $ = id => document.getElementById(id);
  const main = $("main"), workspace = $("workspace"), handle = $("resize-handle");
  const mobile = matchMedia("(max-width:700px)");
  const defaultState = () => ({schema:1, completed:{}, notes:{}, last:lessons[0]?.id || null, sidebarWidth:DEFAULT_WIDTH, collapsed:false, mobileCollapsed:true});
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
      notes:safeMap(input.notes,v=>typeof v==="string"),
      last:validId(input.last)?input.last:d.last,
      sidebarWidth:Number.isFinite(input.sidebarWidth)?Math.max(200,Math.min(500,input.sidebarWidth)):d.sidebarWidth,
      collapsed:typeof input.collapsed==="boolean"?input.collapsed:d.collapsed,
      mobileCollapsed:typeof input.mobileCollapsed==="boolean"?input.mobileCollapsed:d.mobileCollapsed
    };
  }
  try { state=normalize(JSON.parse(localStorage.getItem(KEY)||"null")); } catch(e) { storageAvailable=false; }
  activeId=state.last;
  // Folder state is independent from lesson progress and existing backups.
  const navGroups=config.curriculumGroups||[];
  const groupById=new Map(), groupPathByLesson=new Map();
  function collectGroups(groups,ancestors=[]){
    for(const g of groups){
      groupById.set(g.id,g);
      const path=[...ancestors,g.id];
      if(g.children)collectGroups(g.children,path);
      else for(const id of g.lessonIds||[])groupPathByLesson.set(id,path);
    }
  }
  collectGroups(navGroups);
  function groupLessons(g){return g.children?g.children.flatMap(groupLessons):(g.lessonIds||[]).map(id=>lessons.find(l=>l.id===id)).filter(Boolean);}
  const NAV_KEY=KEY+":folders";
  let openGroups=new Set(groupPathByLesson.get(activeId)||[]);
  try{const saved=JSON.parse(localStorage.getItem(NAV_KEY)||"null");if(Array.isArray(saved))openGroups=new Set(saved.filter(id=>groupById.has(id)));}catch(e){}
  function saveFolders(){try{localStorage.setItem(NAV_KEY,JSON.stringify([...openGroups]));}catch(e){}}
  function revealLesson(id){let changed=false;for(const gid of groupPathByLesson.get(id)||[]){if(!openGroups.has(gid)){openGroups.add(gid);changed=true;}}if(changed){saveFolders();renderNav();}}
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
  function lessonRow(l){
    const index=lessons.indexOf(l)+1,done=!!state.completed[l.id];
    const btn=el("button","nav-item"+(l.id===activeId?" active":"")+(done?" complete":""));
    btn.type="button";btn.dataset.id=l.id;
    btn.setAttribute("aria-label",index+". "+l.title+(done?" (완료)":" (미완료)"));
    if(l.id===activeId)btn.setAttribute("aria-current","location");
    btn.append(el("span","number",String(index).padStart(2,"0")),el("span","nav-title",l.title));
    btn.addEventListener("click",()=>jump(l.id));
    const row=el("div","basic-nav-row");const cb=el("input");
    cb.type="checkbox";cb.checked=done;cb.setAttribute("aria-label",l.title+" 학습 완료");
    cb.addEventListener("change",()=>{state.completed[l.id]=cb.checked;save();renderCards();renderNav();updateProgress();});
    row.append(btn,cb);return row;
  }
  function renderNav(){
    const nav=$("nav"),side=$("sidebar").querySelector(".sidebar-content");
    const scroll=side.scrollTop,focused=document.activeElement?.dataset?.folderToggle;
    nav.replaceChildren();
    const visible=new Set(currentLessons().map(l=>l.id));
    if(!visible.size){nav.append(el("p","muted",lessons.length?"모든 단원을 완료했어요.":"아직 학습 단원이 없습니다."));return;}
    const tools=el("div","folder-tools");
    for(const [label,open] of [["모두 펼치기",true],["모두 접기",false]]){
      const b=el("button","",label);b.type="button";
      b.addEventListener("click",()=>{openGroups=new Set(open?[...groupById.keys()]:[]);saveFolders();renderNav();});
      tools.append(b);
    }
    nav.append(tools,el("p","folder-help","폴더별로 순서대로 · 다른 폴더는 자유롭게 이동"));
    function renderGroup(g,level){
      const all=groupLessons(g), available=all.filter(l=>visible.has(l.id));
      if(!available.length)return null;
      const open=openGroups.has(g.id),done=all.filter(l=>state.completed[l.id]).length;
      const wrap=el("section","curriculum-folder"+(level?" subfolder":" rootfolder"));
      wrap.dataset.groupId=g.id;wrap.classList.toggle("has-active",all.some(l=>l.id===activeId));
      const head=el("div","folder-head"),toggle=el("button","folder-toggle");
      toggle.type="button";toggle.dataset.folderToggle=g.id;
      toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-controls","folder-"+g.id);
      toggle.append(el("span","folder-chevron",open?"▾":"▸"));
      const label=el("span","folder-label");
      label.append(el("span","folder-title",g.title),el("span","folder-meta",String(lessons.indexOf(all[0])+1).padStart(2,"0")+"–"+String(lessons.indexOf(all[all.length-1])+1).padStart(2,"0")+" · "+done+"/"+all.length+" 완료"));
      toggle.append(label);
      toggle.addEventListener("click",()=>{if(openGroups.has(g.id))openGroups.delete(g.id);else openGroups.add(g.id);saveFolders();renderNav();});
      const start=el("button","folder-start",done===all.length?"복습":"시작");
      start.type="button";start.setAttribute("aria-label",g.title+" "+(done===all.length?"복습":"첫 미완료 문제 시작"));
      start.addEventListener("click",()=>jump((all.find(l=>!state.completed[l.id])||all[0]).id));
      head.append(toggle,start);wrap.append(head);
      const body=el("div","folder-body");body.id="folder-"+g.id;body.hidden=!open;
      if(g.children){for(const child of g.children){const node=renderGroup(child,level+1);if(node)body.append(node);}}
      else{
        if(g.note)body.append(el("p","folder-note",g.note));
        if(g.requires?.length){
          const deps=el("div","folder-deps");deps.append(el("span","", "선행 개념 · 이미 알면 생략"));
          for(const id of g.requires){const req=groupById.get(id);if(!req)continue;const b=el("button","",req.title);b.type="button";b.addEventListener("click",()=>jump((groupLessons(req).find(l=>!state.completed[l.id])||groupLessons(req)[0]).id));deps.append(b);}
          body.append(deps);
        }
        for(const l of available)body.append(lessonRow(l));
      }
      wrap.append(body);return wrap;
    }
    for(const g of navGroups){const node=renderGroup(g,0);if(node)nav.append(node);}
    for(const l of currentLessons())if(!groupPathByLesson.has(l.id))nav.append(lessonRow(l));
    side.scrollTop=scroll;
    if(focused){const b=[...nav.querySelectorAll("[data-folder-toggle]")].find(n=>n.dataset.folderToggle===focused);if(b)b.focus({preventScroll:true});}
  }
  function setActive(id,persist=true) {
    if(!validId(id))return;
    activeId=id;
    const path=groupPathByLesson.get(id)||[];
    for(const node of $("nav").querySelectorAll("[data-group-id]"))node.classList.toggle("has-active",path.includes(node.dataset.groupId));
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
    const isHomework=lesson.id.startsWith("hw4-problem-");
    const article=el("article","card"+(isHomework?" homework-card":"")+(done?" completed":""));article.id="lesson-"+lesson.id;article.dataset.lessonId=lesson.id;
    const heading=el("div","card-heading"), title=el("div","card-title-wrap");
    heading.append(el("div","unit-number",String(index).padStart(2,"0")));
    title.append(el("div","eyebrow",(isHomework?"HW PROBLEM ":"EXERCISE ")+String(index).padStart(2,"0")+"  ·  "+lesson.stage),el("h2","",lesson.title),el("p","lesson-goal",lesson.goal));
    heading.append(title);
    const label=el("label","complete-toggle"), check=el("input");
    check.type="checkbox";check.checked=done;check.setAttribute("aria-label",lesson.title+" 학습 완료");
    const labelText=el("span","",done?"학습 완료됨":"학습 완료");
    label.append(check,labelText);article.append(heading);
    check.addEventListener("change",()=>{
      state.completed[lesson.id]=check.checked;save();updateProgress();renderNav();
      if(filter==="incomplete"&&check.checked){
        const next=currentLessons().find(l=>lessons.indexOf(l)>lessons.indexOf(lesson))||currentLessons()[0];
        renderCards();if(next)jump(next.id,false);else main.scrollTop=0;
      }else{article.classList.toggle("completed",check.checked);labelText.textContent=check.checked?"학습 완료됨":"학습 완료";}
      toast(check.checked?"학습 완료로 기록했어요.":"학습 완료 표시를 해제했어요.");
    });
    if(lesson.prerequisite){const link=el("a","lesson-prerequisite",lesson.prerequisite.label);link.href=lesson.prerequisite.url;article.append(link);}
    article.append(section("exercise",isHomework?"HW Problem":"Exercise",lesson.exercise));
    if(isHomework){
      article.append(foldSection(lesson,"solution","Solution · 풀이",lesson.solution),section("section-box theory","사용 정의 · 정리",lesson.theory),foldSection(lesson,"proof","Pf. · 증명 복습",lesson.proof));
    }else{
      article.append(foldSection(lesson,"solution","Solution",lesson.solution),section("section-box theory","Def. / Thm.",lesson.theory),...(lesson.proof?[foldSection(lesson,"proof","Pf.",lesson.proof)]:[]));
    }
    const foldTools=el("div","basic-fold-tools");for(const [open,name] of [[true,"이 문제 전체 펼치기"],[false,"이 문제 전체 접기"]]){const b=el("button","",name);b.type="button";b.addEventListener("click",()=>{for(const kind of ["solution","proof"])setFold(lesson.id,kind,open);});foldTools.append(b);}article.append(foldTools);article.append(section("key","핵심",lesson.key));
    const notes=el("section","notes"), noteHeading=el("div","note-heading"), noteTitle=el("div","note-title","개인 학습 메모"), noteStatus=el("span","note-status",state.notes[lesson.id]?"저장됨":"자동 저장");
    noteHeading.append(noteTitle,noteStatus);
    const textarea=el("textarea");textarea.setAttribute("aria-label",lesson.title+" 개인 학습 메모");
    textarea.placeholder="이해하지 못한 부분, 증명에서 막힌 부분, 추가 배경지식 또는 복습할 내용을 기록하세요.";
    textarea.value=state.notes[lesson.id]||"";
    textarea.addEventListener("input",()=>{state.notes[lesson.id]=textarea.value;save();noteStatus.textContent=storageAvailable?"저장됨":"저장 실패";});
    notes.append(noteHeading,textarea);article.append(notes);
    const completion=el("div","card-completion");completion.append(label);article.append(completion);return article;
  }
  function renderCards() {
    const cards=$("cards");cards.replaceChildren();
    const list=currentLessons();
    if(list.length) {const frag=document.createDocumentFragment();list.forEach(l=>frag.append(card(l)));cards.append(frag);}
    else if(!lessons.length){const empty=el("div","empty");empty.append(el("h2","","새로운 커리큘럼을 기다리고 있어요."),el("p","","이 사이트는 공통 템플릿입니다. 새 사이트를 Remix한 뒤 curriculum.js에 학습 내용을 채우면 바로 학습을 시작할 수 있어요."),el("p","","디자인, 목차, 진도, 메모, 수식 렌더링은 그대로 재사용됩니다."));cards.append(empty);}
    else {const empty=el("div","empty");empty.append(el("h2","","모든 학습을 완료했어요!"),el("p","","전체 단원에서 복습하거나 완료 표시를 해제할 수 있어요."));const button=el("button","","전체 단원 보기");button.addEventListener("click",()=>setFilter("all"));empty.append(button);cards.append(empty);}
    if(config.relatedSite && lessons.length){
      const back=el("div","lab-return");
      const link=el("a","related-study",config.relatedSite.label);
      link.href=config.relatedSite.url;back.append(el("span","","이해했다면 상위 Lab으로 복귀"),link);cards.append(back);
    }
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
    setActive(id);revealLesson(id);state.last=id;save();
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
      state={...state,...loaded,completed:{...state.completed,...loaded.completed},notes:{...state.notes,...loaded.notes}};
      activeId=state.last;save();syncSidebar();setFilter("all",false);jump(activeId);toast("진도와 메모를 불러왔어요.");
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
    const related=config.relatedSites||(config.relatedSite?[config.relatedSite]:[]);
    if(related.length){
      const group=el("div","related-study-list");
      if(config.relatedSites)group.append(el("span","related-study-heading","하위 Study Lab · 막힐 때만"));
      for(const item of related){const link=el("a","related-study",item.label);link.href=item.url;group.append(link);}
      $("roadmap-insight").after(group);
    }
    $("footer-subject").textContent=config.subjectLabel;
    if(!lessons.length)for(const id of ["resume","filter-all","filter-incomplete","expand-all","collapse-all"])$(id).disabled=true;
  }
  applyConfig();renderCards();renderNav();updateProgress();syncSidebar();
  const anchor=location.hash.startsWith("#lesson-")?location.hash.slice(8):null;
  if(validId(anchor))requestAnimationFrame(()=>jump(anchor,false));
})();
