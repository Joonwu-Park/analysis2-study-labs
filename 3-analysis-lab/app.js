(() => {
  "use strict";
  const config = window.STUDY_LAB;
  const lessons = config.lessons;
  const KEY = "github-pages:analysis2-study-labs:" + config.id + ":v1";
  const DEFAULT_WIDTH = 302;
  const $ = id => document.getElementById(id);
  const main = $("main"), workspace = $("workspace"), handle = $("resize-handle");
  const mobile = matchMedia("(max-width:700px)");
  const defaultState = () => ({schema:1, completed:{}, review:{}, notes:{}, last:lessons[0]?.id || null, sidebarWidth:DEFAULT_WIDTH, collapsed:false, mobileCollapsed:true});
  let storageAvailable = true, state = defaultState(), filter = "all", activeId = state.last;
  let expanded = new Set(), toastTimer, scrollFrame, programmaticUntil = 0;
  const validId = id => typeof id === "string" && lessons.some(l => l.id === id);
  const safeMap = (value, predicate) => Object.fromEntries(
    Object.entries(value && typeof value === "object" && !Array.isArray(value) ? value : {})
      .filter(([k,v]) => validId(k) && predicate(v))
  );
  function normalize(input) {
    const d = defaultState();
    if (!input || typeof input !== "object") return d;
    return {...d,
      completed:safeMap(input.completed, v=>typeof v==="boolean"),
      review:safeMap(input.review,v=>typeof v==="boolean"),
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
    if(!display&&tex.length>31)node.classList.add("long-inline");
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
  const currentLessons=()=>lessons.filter(l=>filter==="a"?l.group==="a":filter==="mock"?l.group==="exam"&&l.no!=="추가":filter==="review"?state.review[l.id]:filter==="incomplete"?!state.completed[l.id]:true);
  const step = id => lessons.find(x=>x.id===id);
  function updateSections(){
    document.querySelectorAll("#route button").forEach(b=>{
      const set=groupLessons(groupById.get(b.dataset.group));
      b.querySelector(".route-status").textContent=set.filter(l=>state.completed[l.id]).length+" / "+set.length;
      b.classList.toggle("current",set.some(l=>l.id===activeId));
    });
  }
  function updateLesson(id,checked) {
    state.completed[id]=checked;save();
    const card=$("lesson-"+id);
    if(card){
      card.classList.toggle("completed",checked);
      card.querySelector(".complete-toggle input").checked=checked;
      card.querySelector(".complete-toggle span").textContent=checked?"학습 완료됨":"학습 완료";
    }
    if(filter==="incomplete"&&checked){
      const next=currentLessons().find(l=>lessons.indexOf(l)>lessons.indexOf(step(id)))||currentLessons()[0];
      renderCards(); if(next)jump(next.id,false);else main.scrollTop=0;
    }
    updateProgress();renderNav();
    toast(checked?"학습 완료로 기록했어요.":"완료 표시를 해제했어요.");
  }
  function updateProgress() {
    const count=completedCount(), total=lessons.length, percent=total?Math.round(count/total*100):0;
    $("top-count").textContent=count+" / "+total+" 완료";$("top-percent").textContent=percent+"%";
    $("sidebar-percent").textContent=percent+"%";$("sidebar-count").textContent=count+" / "+total+"개 학습 완료";
    $("progress-fill").style.width=percent+"%";$("progress-track").setAttribute("aria-valuenow",percent);
    $("lesson-count").textContent=filter==="incomplete"?currentLessons().length:total;
    $("hero-count").textContent=total+"문제";
    updateSections();
    const next=state.completed[state.last]?lessons.find(l=>!state.completed[l.id]):step(state.last);
    $("resume").title=next?"Ex "+next.no+" · "+next.title:"다시 보기";
    const launch=lessons.find(l=>!state.completed[l.id]&&l.id!=="twopoints"&&l.group==="a");
    $("start-now").textContent=launch?"Ex "+launch.no+"부터 시작 →":"목표 B로 이동 →";
    $("start-now").onclick=()=>jump(launch?.id||"ball");
  }
  function lessonRow(l){
    const index=l.no,done=!!state.completed[l.id];
    const btn=el("button","nav-item"+(l.id===activeId?" active":"")+(done?" complete":""));
    btn.type="button";btn.dataset.id=l.id;
    btn.setAttribute("aria-label",index+". "+l.title+(done?" (완료)":" (미완료)"));
    if(l.id===activeId)btn.setAttribute("aria-current","location");
    btn.append(el("span","number",String(index).padStart(2,"0")),el("span","nav-title",l.title));
    btn.addEventListener("click",()=>jump(l.id));
    const row=el("div","basic-nav-row");const cb=el("input");
    cb.type="checkbox";cb.checked=done;cb.setAttribute("aria-label",l.title+" 학습 완료");
    cb.addEventListener("change",()=>{updateLesson(l.id,cb.checked);});
    row.append(btn,cb);return row;
  }
  function renderNav(){
    const nav=$("nav"),side=$("sidebar").querySelector(".sidebar-content");
    const scroll=side.scrollTop,focused=document.activeElement?.dataset?.folderToggle;
    nav.replaceChildren();
    const visible=new Set(currentLessons().map(l=>l.id));
    
    const tools=el("div","folder-tools");
    for(const [label,open] of [["모두 펼치기",true],["모두 접기",false]]){
      const b=el("button","",label);b.type="button";
      b.addEventListener("click",()=>{openGroups=new Set(open?[...groupById.keys()]:[]);saveFolders();renderNav();});
      tools.append(b);
    }
    nav.append(tools,el("p","folder-help","위에서 아래로 풉니다. 번호는 기존 연습문제와 같습니다."));
    function renderGroup(g,level){
      const all=groupLessons(g), available=all.filter(l=>visible.has(l.id));
      if(!available.length && filter==="incomplete")return null;
      const open=openGroups.has(g.id),done=all.filter(l=>state.completed[l.id]).length;
      const wrap=el("section","curriculum-folder"+(level?" subfolder":" rootfolder"));
      wrap.dataset.groupId=g.id;wrap.classList.toggle("has-active",all.some(l=>l.id===activeId));
      const head=el("div","folder-head"),toggle=el("button","folder-toggle");
      toggle.type="button";toggle.dataset.folderToggle=g.id;
      toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-controls","folder-"+g.id);
      toggle.append(el("span","folder-chevron",open?"▾":"▸"));
      const label=el("span","folder-label");
      label.append(el("span","folder-title",g.title),el("span","folder-meta",done+" / "+all.length+" 완료"));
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
        for(const l of (filter==="incomplete"?available:all))body.append(lessonRow(l));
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
    activeId=id;updateSections();
    const path=groupPathByLesson.get(id)||[];
    for(const node of $("nav").querySelectorAll("[data-group-id]"))node.classList.toggle("has-active",path.includes(node.dataset.groupId));
    if(persist && state.last!==id){state.last=id;save();syncHash(id);}
    for(const btn of $("nav").querySelectorAll(".nav-item")){
      const selected=btn.dataset.id===id;btn.classList.toggle("active",selected);
      if(selected)btn.setAttribute("aria-current","location");else btn.removeAttribute("aria-current");
    }
  }
  // Each disclosure retains its own state. Hidden math is typeset on first opening.
  const act=(text,fn,cls="")=>{
    const b=el("button",cls,text);b.type="button";b.addEventListener("click",fn);return b;
  };
  function disclosure(part,key,inner=false){
    const d=el("details",inner?"part":"part-box "+part.kind),s=el("summary");
    const label=el("span","part-label");
    renderInline(part.title,label);s.append(label);d.append(s);
    if(part.body)d.append(richOnOpen(d,part.body));
    if(part.parts){
      const body=el("div","child-parts");
      part.parts.forEach((p,i)=>body.append(disclosure(p,key+"-"+i,true)));
      d.append(body);
    }
    d.open=expanded.has(key);
    d.addEventListener("toggle",()=>d.open?expanded.add(key):expanded.delete(key));
    if(d.open)d.loadContent?.();
    return d;
  }
  function richOnOpen(d,text){
    const body=el("div","explanation");
    d.loadContent=()=>{if(!body.firstChild)body.append(rich(text));};
    d.addEventListener("toggle",()=>{if(d.open)d.loadContent();});return body;
  }
  function setAll(container,open){
    if(!container||running&&open)return;
    for(const d of container.querySelectorAll("details:not(.notes)")){
      if(open)d.loadContent?.();
      d.open=open;
    }
  }
  function card(l){
    const id=l.id,done=!!state.completed[id],art=el("article","card"+(done?" completed":""));
    art.id="lesson-"+id;art.dataset.lessonId=id;
    const heading=el("div","card-heading"),title=el("div","card-title-wrap");
    const meta=el("div","eyebrow",l.target?"목표 "+l.target+"   /   "+l.stage.split(" · ")[1]:l.stage);
    title.append(meta,el("h2","",l.title));
    if(l.goal)title.append(el("p","lesson-goal",l.goal));
    heading.append(el("div","unit-number",l.no),title);art.append(heading);
    const q=el("section","section exercise");q.append(el("h3","","Exercise "+l.no),rich(l.exercise));
    if(l.tool)q.append(disclosure({kind:"tool",...l.tool},id+"-tool"));
    art.append(q);
    const extra=el("div","answers");
    if(l.hints.length){
      const clues=el("div","clues");
      l.hints.forEach((t,i)=>clues.append(disclosure({kind:"hint",title:"힌트 "+(i+1),body:t},id+"-hint"+i)));
      extra.append(clues);
    }
    const experiment=illustration(Number(l.no));
    if(experiment)extra.append(experiment);
    l.sections.forEach((part,i)=>extra.append(disclosure(part,id+"-"+i)));
    const tools=el("div","basic-fold-tools");
    tools.append(act("이 문제 전체 펼치기",()=>setAll(art,true)),act("이 문제 전체 접기",()=>setAll(art,false)));
    extra.append(tools);art.append(extra);
    const notes=el("details","notes"),notelabel=el("summary"),status=el("span","note-status",state.notes[id]?"저장됨":"자동 저장");
    notelabel.append(el("span","note-title","내 메모"),status);
    const input=el("textarea");input.setAttribute("aria-label",l.title+" 개인 학습 메모");
    input.placeholder="다시 써 볼 증명의 한 줄이나 질문을 적어 보세요.";input.value=state.notes[id]||"";
    input.addEventListener("input",()=>{state.notes[id]=input.value;save();status.textContent=storageAvailable?"저장됨":"저장 실패";});
    notes.append(notelabel,input);art.append(notes,el("p","reference",l.source));
    const end=el("div","card-completion"),label=el("label","complete-toggle"),cb=el("input");
    cb.type="checkbox";cb.checked=done;cb.setAttribute("aria-label","Ex "+l.no+" 학습 완료");
    cb.addEventListener("change",()=>updateLesson(id,cb.checked));
    label.append(cb,el("span","",done?"학습 완료됨":"학습 완료"));
    const review=act("",()=>{
      state.review[id]=!state.review[id];save();refresh();
      if(filter==="review"&&!state.review[id])setFilter("review");
    },"review-button");
    function refresh(){review.setAttribute("aria-pressed",String(!!state.review[id]));review.textContent=state.review[id]?"★ 복습 예정":"☆ 복습";}
    refresh();
    const displayed=lessons,idx=displayed.indexOf(l);
    const next=displayed.slice(idx+1).find(u=>filter==="incomplete"?!state.completed[u.id]:filter==="review"?state.review[u.id]:filter==="mock"?u.no!=="추가":true);
    end.append(review,label);
    if(next){
      const nextBtn=act("다음 "+next.no+" →",()=>jump(next.id),"next-button");
      nextBtn.title=next.title;end.append(nextBtn);
    }else if(filter==="mock"){end.append(act("마지막 응용 →",()=>jump("residual"),"next-button"));}
    else end.append(act("처음으로 ↑",()=>{main.scrollTop=0;},"next-button"));
    art.append(end);return art;
  }
  function renderCards(){
    const cards=$("cards"),lst=currentLessons();
    cards.replaceChildren();
    if(lst.length){
      const fragment=document.createDocumentFragment();
      for(const l of lst)fragment.append(card(l));
      cards.append(fragment);
    }else{
      const box=el("div","empty");
      box.append(el("h2","",filter==="review"?"복습할 문제를 골라 주세요.":"모든 문제를 완료했어요!"),
        el("p","",filter==="review"?"각 문제 아래의 ☆ 복습을 눌러 이곳에 모아 볼 수 있어요.":"다음에는 증명의 첫 줄만 다시 써 보세요."),act("전체 문제 보기",()=>setFilter("all")));
      cards.append(box);
    }
  }
  function setFilter(value,move=true){
    if(running)pauseClock();
    filter=value;
    for(const b of document.querySelectorAll("[data-view]")){
      const is=b.dataset.view===value;b.classList.toggle("active",is);b.setAttribute("aria-pressed",String(is));
    }
    $("clock").hidden=value!=="mock";$("focus-label").hidden=value!=="a";
    const list=currentLessons();
    if(!list.some(l=>l.id===activeId)&&list.length)activeId=list[0].id;
    renderCards();renderNav();updateProgress();
    if(move){
      if(list.length){setActive(activeId);revealLesson(activeId);}
      document.querySelector(".toolbar").scrollIntoView({block:"start",behavior:"instant"});
      if(list.length){setActive(list[0].id);syncHash(list[0].id);}
    }
  }
  function syncHash(id){
    const hash="#lesson-"+id;
    if(location.hash!==hash)try{history.replaceState(null,"",hash);}catch{}
  }
  function jump(id,closeDrawer=true){
    if(!validId(id))return;
    if(!currentLessons().some(l=>l.id===id))setFilter("all",false);
    setActive(id);revealLesson(id);state.last=id;save();syncHash(id);
    programmaticUntil=performance.now()+200;
    if(closeDrawer&&mobile.matches&&!isCollapsed())setCollapsed(true);
    $("lesson-"+id)?.scrollIntoView({block:"start",behavior:"instant"});
    const selected=$("nav").querySelector(".nav-item.active"),side=$("sidebar").querySelector(".sidebar-content");
    if(selected&&!isCollapsed()){
      const r=selected.getBoundingClientRect(),s=side.getBoundingClientRect();
      if(r.bottom>s.bottom-10||r.top<s.top+10)side.scrollTop+=r.top-s.top-s.height*.42;
    }
  }
  function observeScroll(){
    if(scrollFrame)return;
    scrollFrame=requestAnimationFrame(()=>{
      scrollFrame=0;if(performance.now()<programmaticUntil)return;
      const cards=[...$("cards").querySelectorAll(".card")];
      if(!cards.length)return;
      const threshold=main.getBoundingClientRect().top+Math.min(180,main.clientHeight*.3);
      let candidate=null;
      for(const c of cards){if(c.getBoundingClientRect().top<=threshold)candidate=c;else break;}
      if(candidate&&candidate.dataset.lessonId!==activeId)setActive(candidate.dataset.lessonId);
    });
  }
  main.addEventListener("scroll",observeScroll,{passive:true});
  $("resume").addEventListener("click",()=>{
    const id=state.last;
    if(!state.completed[id])return jump(id);
    const tail=lessons.slice(lessons.indexOf(step(id))+1);
    jump((tail.find(x=>!state.completed[x.id])||lessons.find(x=>!state.completed[x.id])||step(id)).id);
  });
  for(const b of document.querySelectorAll("[data-view]"))b.onclick=()=>setFilter(b.dataset.view);
  $("expand-all").onclick=()=>setAll($("cards"),true);
  $("collapse-all").onclick=()=>setAll($("cards"),false);
  let remaining=1440,deadline=0,interval=0,running=false;
  function paintClock(){
    const n=Math.max(0,remaining);
    $("clock-value").textContent=String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");
    $("clock-hint").textContent=running?" 해설 가림":n===0?" 채점 시간":" 3문제 · 각 10점";
    $("clock-toggle").textContent=running?"멈추고 해설 보기":n===0?"다시 시작":n===1440?"시작":"계속 풀기";
    $("cards").classList.toggle("testing",running);$("expand-all").disabled=running;
  }
  function pauseClock(){
    if(running)remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
    running=false;clearInterval(interval);paintClock();
  }
  $("clock-toggle").onclick=()=>{
    if(running){pauseClock();return;}
    if(!remaining)remaining=1440;
    setAll($("cards"),false);deadline=Date.now()+remaining*1000;running=true;paintClock();
    interval=setInterval(()=>{
      remaining=Math.ceil((deadline-Date.now())/1000);
      if(remaining<=0){pauseClock();toast("24분이 지났어요. 각 풀이 아래에서 채점해 보세요.");}else paintClock();
    },300);
  };
  $("clock-reset").onclick=()=>{pauseClock();remaining=1440;paintClock();};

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
      const dict=(x,type)=>x&&typeof x==="object"&&!Array.isArray(x)&&Object.entries(x).every(([id,v])=>validId(id)&&typeof v===type);
      if(!input||input.schema!==1||input.app!==config.id||!dict(input.completed,"boolean")||!dict(input.notes,"string")||(input.review!==undefined&&!dict(input.review,"boolean")))throw Error("이 Analysis Lab의 백업 파일이 아닙니다.");
      if(!confirm("기존 진도와 메모를 유지하고 백업 내용을 합칠까요?"))return;
      const loaded=normalize(input);
      for(const {id} of lessons){
        if(loaded.completed[id])state.completed[id]=true;
        if(loaded.review[id])state.review[id]=true;
        const parts=(state.notes[id]||"").split("\n\n——\n\n");
        if(loaded.notes[id]&&!parts.includes(loaded.notes[id]))state.notes[id]=[state.notes[id],loaded.notes[id]].filter(Boolean).join("\n\n——\n\n");
      }
      state.last=loaded.last;
      activeId=state.last;save();setFilter("all",false);jump(activeId);toast("진도와 메모를 합쳤어요.");
    }catch(err){toast("불러올 수 없습니다. "+err.message);}
  });
  function applyConfig(){
    document.title=config.pageTitle;
    document.querySelector('meta[name="description"]').content=config.description;
    $("brand-subject").textContent=config.subjectLabel;
    $("sidebar-title").textContent=config.sidebarTitle;
    $("sidebar-description").textContent=config.sidebarDescription;
    $("hero-title").textContent=config.heroTitle;
    $("hero-description").textContent=config.description;
    $("preview-body").append(rich(String.raw`문제는 이차함수의 출력을 조금 움직였을 때 해가 어떻게 바뀌는지 알아내는 것이다.
\[P(x,y)=(x^2+y,\,x+y^2)=(t,\,2t).\]
원점에서 일차항만 남기면 \((y,x)=(t,2t)\)다. 가까운 곳에 해가 정확히 하나 있으며 \(x'(0)=2,\ y'(0)=1\)이라고 해도 될까? 그 근거를 A부터 D까지 차례로 만든다.
**공부 방법** 목표 문제의 첫 줄을 90초 동안 써 본다. 아직 증명하지 않은 정리는 일단 사용하고, 예제와 증명을 마친 뒤 그 줄만 다시 채운다.
벡터의 길이는 \(|h|\), 연산자 노름은 \(\|A\|\), 미분은 강의노트처럼 \(f'(a)\)로 쓴다. **+**는 이어지는 증명, **−**는 가정을 빼 보는 반례다.`));
    $("big-picture").onclick=()=>{$("preview").hidden=!$("preview").hidden;$("big-picture").setAttribute("aria-expanded",String(!$("preview").hidden));};
    const route=$("route");
    navGroups.slice(0,4).forEach((g,i)=>{
      const b=el("button","route-step");b.dataset.group=g.id;
      b.append(el("span","route-letter","ABCD"[i]),el("span","route-name",["유일성","존재성","역함수","음함수"][i]),el("span","route-status"));
      b.setAttribute("aria-label",g.title+" 첫 문제로");b.title=g.note;b.onclick=()=>jump(g.lessonIds[0]);route.append(b);
    });
    $("footer-subject").textContent=config.subjectLabel;
    if(!lessons.length)for(const id of ["resume","filter-all","filter-incomplete","expand-all","collapse-all"])$(id).disabled=true;
  }
function illustration(n){
 const spec={
 2:["직선의 기울기를 바꿔 보기","\\(x>0\\)에서 \\(f(x,y)/x\\)를 비교한다. 파란 선은 \\(y=mx\\), 주황 선은 \\(y=x^2\\)이다. 오른쪽으로 갈수록 \\(x\\)가 0에 가까워진다."],
 4:["성분마다 필요한 시각 고르기","\\(c'(t)=(2t,3t^2)\\)이다. 파란 선과 초록 선은 두 성분, 점선은 두 성분이 각각 도달해야 하는 값 1이다."],
 8:["실제로 몇 번이면 충분할까","실제 오차를 몰라도 등비급수로 보장한 상계를 볼 수 있다. 계산값과 보장된 자릿수는 다르다."],
 10:["두 추정으로 보장되는 출력 비교","\\(r\\)와 \\(L=|y|\\)를 바꾸며 두 방법을 비교한다. 각 방법의 상계가 \\(r\\) 이하이고 수축률이 1보다 작아야 해당 방법으로 해를 보장한다."],
 23:["해의 첫 성분 비교","가로축은 \\(z\\), 세로축은 \\(x\\)이다. 세로선을 좌우로 움직여 같은 \\(z\\)에서 두 \\(x\\)가 얼마나 갈라지는지 관찰한다."]
 }[n];
 if(!spec)return null;
 const panel=el('details','experiment'),summary=el('summary','', '그림 실험  ·  '+spec[0]);
 const box=el('div','sample');panel.append(summary,box);box.append(rich(spec[1]));
 const graph=el('div','plot'),controls=el('div','controls'),out=el('div','readout');out.setAttribute("aria-live","polite");box.append(graph,controls,out);
 function slider(title,min,max,step,val){
  const c=el('label','slide'),cap=el('span','',title),v=el('strong'),s=el('input');s.type='range';s.min=min;s.max=max;s.step=step;s.value=val;
  s.setAttribute('aria-label',title);s.oninput=draw;c.append(cap,s,v);controls.append(c);s.readout=v;return s
 }
 function preset(title,set){const b=el('button','preset',title);b.onclick=()=>{set();draw()};controls.append(b)}
 let a,b;
 if(n===2){a=slider('기울기 m',0,4,.05,2);preset('m = 0.1',()=>a.value=1);preset('m = 0.001',()=>a.value=3)}
 if(n===4){a=slider('시각 t',0,1,.000001,.5);preset('첫 성분 일치',()=>a.value=.5);preset('둘째 성분 일치',()=>a.value=1/Math.sqrt(3));preset('변위 방향 투영 일치',()=>a.value=(Math.sqrt(7)-1)/3)}
 if(n===8){a=slider('반복 n',0,12,1,3);preset('첫 이동',()=>a.value=1);preset('보장 시점',()=>a.value=8)}
 if(n===10){a=slider('공의 반경 r',.05,.65,.01,.25);b=slider('출력 길이 L',0,.45,.000001,.125);preset('일반 상계의 경계',()=>{a.value=.25;b.value=.125});preset('08의 대각선 출력',()=>{a.value=.25;b.value=Math.SQRT2/8});preset('수축률이 1인 경우',()=>{a.value=.5;b.value=.125})}
 if(n===23){a=slider('매개변수 z',0,1,.002,.48);preset('교점',()=>a.value=.5);preset('교점 바로 옆',()=>a.value=.52)}
 function plot(ticks,range,curves,pos,memo,ref){
  const width=464,height=204,left=42,right=426,top=17,base=169,x=v=>left+v*(right-left),y=v=>base-(base-top)*v/range;
  let html='<svg viewBox="0 0 464 204" width="100%" role="img" aria-label="'+memo+'">';
  function line(x1,y1,x2,y2,c,dash=''){html+='<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="1.5" stroke-dasharray="'+dash+'"/>'}
  function txt(px,py,value){html+='<text x="'+px+'" y="'+py+'" fill="#4b6579" text-anchor="middle" font-size="13" font-family="sans-serif">'+value+'</text>'}
  for(let j=0;j<=4;j++){line(x(j/4),top,x(j/4),base,'#dde6ed');txt(x(j/4),191,ticks[j])}
  for(const v of [0,range/2,range]){line(left,y(v),right,y(v),'#ccdae5');txt(20,y(v)+4,+(v.toFixed(3)))}
  if(ref!==null){line(left,y(ref),right,y(ref),'#667687','5 4');if(ref!==range/2)txt(20,y(ref)+5,ref)}
  line(x(pos),top,x(pos),base,'#49667a','3 3');
  for(const [c,f] of curves){
   const pts=[];for(let j=0;j<=180;j++)pts.push(x(j/180).toFixed(2)+','+y(f(j/180)).toFixed(2));
   html+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+c+'" stroke-width="3.2" stroke-linejoin="round"/><circle cx="'+x(pos)+'" cy="'+y(f(pos))+'" r="5" fill="'+c+'" stroke="white" stroke-width="1.8"/>';
  }
  graph.innerHTML=html+'</svg>';
 }
 function draw(){
  let v=+a.value;
  if(n===2){
   const m=Math.pow(10,-v);a.readout.textContent=m.toPrecision(3);
   const f=t=>{let x=Math.pow(10,-4*t);return x*m/(x*x+m*m)};
   plot(['1','0.1','0.01','0.001','0.0001'],.6,[['#2673ba',f],['#ca631d',t=>.5]],v/4,"직선 위의 차분몫과 포물선 위의 차분몫",null);
   out.textContent="x = m에서 파란 선의 높이는 0.5다. 고정한 m에서는 x가 더 작아지면 0으로 간다. 매번 m = x로 바꾸면 봉우리만 따라가서 0.5를 유지한다."
  }else if(n===4){
   a.readout.textContent=v.toFixed(4);plot(['0','0.25','0.5','0.75','1'],3,[['#2673ba',t=>2*t],['#008572',t=>3*t*t]],v,"시각에 따른 두 속도 성분",1);
   out.textContent="첫 성분 "+(2*v).toFixed(4)+"   ·   둘째 성분 "+(3*v*v).toFixed(4)+"   ·   두 성분의 합 "+(2*v+3*v*v).toFixed(4)+"\n변위 (1, 1) 방향으로 투영한 값은 합이 2일 때 정확히 일치한다."
  }else if(n===8){
   let z=0;for(let j=0;j<v;j++)z=.125-z*z;
   a.readout.textContent=v+'회';const err=Math.pow(.5,v)/4;
   graph.innerHTML='<div class="values"><div>현재 근삿값<b>'+z.toFixed(8)+'</b></div><div>오차 상계<b>'+err.toPrecision(4)+'</b></div></div>';
   out.textContent=(err<.001?'목표 달성 · 이 상계로 오차가 0.001 미만임을 안다.':'이 상계만으로 아직 오차 0.001 미만을 보장할 수 없다.')+'\n현재 잔차에서 얻은 상계는 '+(2*Math.abs(z-(.125-z*z))).toPrecision(4)+'이다.'
  }else if(n===10){
   const r=v,s=+b.value,q=2*r,first=q*r+s,second=r*r+s;
   a.readout.textContent=r.toFixed(2);b.readout.textContent=s.toFixed(6);
   function bar(label,val){let ok=val<=r+1e-10;return '<div class="meter"><div>'+label+'<b>'+val.toFixed(6)+(ok?' ≤ ':' > ')+r.toFixed(2)+'</b></div><div class="track"><span style="width:'+Math.min(100,100*val/(2*r))+'%;background:'+(ok?'#197c6a':'#c16830')+'"></span></div></div>'}
   graph.innerHTML=bar('일반 상계 · 2r² + L',first)+bar('이차항 상계 · r² + L',second);
   out.textContent="수축률 상계 2r = "+q.toFixed(2)+"   ·   "+(q>=1?'이 공에서 얻은 수축률로는 원리를 적용할 수 없다.':first<=r+1e-10?'두 방법 모두 해를 보장한다.':second<=r+1e-10?'이차항을 직접 쓴 방법만 해를 보장한다.':'두 추정만으로는 판정할 수 없다.')+"\n가운데 선은 공의 반경 r이다. 막대가 선을 넘었다고 해가 없다는 뜻은 아니다."
  }else{
   a.readout.textContent=v.toFixed(3);plot(['0','0.25','0.5','0.75','1'],1,[['#2673ba',t=>t],['#c65b22',t=>1-t]],v,"매개변수 z에 대한 두 해의 첫째 성분",null);
   out.textContent='첫 가지  ('+v.toFixed(3)+', '+(-v-v*v).toFixed(3)+')     ·     둘째 가지  ('+(1-v).toFixed(3)+', '+(v-1-v*v).toFixed(3)+')\n'+(v===.5?'교점에서 두 값이 같다. 양쪽으로 조금씩 움직여 보자.':'같은 z에서 두 해가 다르다. 교점까지의 거리를 더 줄여 보자.')
  }
 }
 draw();return panel
}

  applyConfig();renderCards();renderNav();updateProgress();syncSidebar();
  const anchor=location.hash.startsWith("#lesson-")?location.hash.slice(8):null;
  if(validId(anchor))requestAnimationFrame(()=>jump(anchor));
  window.addEventListener("hashchange",()=>{
    const id=location.hash.startsWith("#lesson-")?location.hash.slice(8):null;
    if(validId(id))jump(id);
  });
})();
