'use strict';
const KEY='study-lab-linear-algebra-v1';
const cards=[...document.querySelectorAll('.lesson')], ids=cards.map(c=>c.dataset.id);
const $=s=>document.querySelector(s);let state={completed:{},notes:{},last:null};let filter='all';
function normalize(v){if(!v||typeof v!=='object'||Array.isArray(v))throw new Error('Invalid backup');let completed={},notes={};for(const id of ids){if(v.completed?.[id]===true)completed[id]=true;if(typeof v.notes?.[id]==='string')notes[id]=v.notes[id].slice(0,20000);}return {completed,notes,last:ids.includes(v.last)?v.last:null};}
try{const raw=localStorage.getItem(KEY);if(raw)state=normalize(JSON.parse(raw));}catch(e){console.warn(e);}
let timer=0;function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('visible'),2800);}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){toast('브라우저 저장이 제한되어 있습니다. 진도를 내보내 주세요.');}}
function refresh(){let total=0;for(const card of cards){const id=card.dataset.id;const done=!!state.completed[id];total+=Number(done);card.classList.toggle('completed',done);card.querySelector('.done').checked=done;card.querySelector('.done-text').textContent=done?'학습 완료됨':'학습 완료';card.querySelector('.note-indicator').textContent=state.notes[id]?.trim()?'● 기록 있음':'';const nav=document.querySelector('[data-nav="'+id+'"]');nav.classList.toggle('completed',done);nav.querySelector('.nav-check').textContent=done?'✓':'';card.hidden=filter==='todo'&&done;}
const pct=Math.round(total/ids.length*100);$('#percent').textContent=pct+'%';$('#bar').style.width=pct+'%';$('#progress-caption').textContent=total+' / '+ids.length+'개 학습 완료';$('#top-count').textContent=total+' / '+ids.length+' 완료';$('#empty').hidden=filter!=='todo'||total!==ids.length;$('#resume').textContent=total===ids.length?'다시 복습':'이어서 학습';}
function syncNotes(){for(const c of cards)c.querySelector('textarea').value=state.notes[c.dataset.id]||'';}
function selectFilter(name){filter=name;$('#filter-all').setAttribute('aria-pressed',name==='all');$('#filter-todo').setAttribute('aria-pressed',name==='todo');refresh();}
function go(id){if(!ids.includes(id))return;selectFilter('all');state.last=id;persist();document.getElementById('lesson-'+id).scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#lesson-'+id);closeMobileSidebar();}
for(const card of cards){const id=card.dataset.id;card.querySelector('.done').addEventListener('change',e=>{if(e.target.checked){state.completed[id]=true;toast('단원 '+id+' 학습 완료!');}else{delete state.completed[id];toast('완료 체크를 해제했습니다.');}state.last=id;persist();refresh();});card.querySelector('textarea').addEventListener('input',e=>{state.notes[id]=e.target.value;state.last=id;persist();card.querySelector('.note-indicator').textContent=e.target.value.trim()?'● 기록 있음':'';});for(const d of card.querySelectorAll('.fold'))d.addEventListener('toggle',()=>{if(d.open){state.last=id;persist();}});}
for(const nav of document.querySelectorAll('[data-nav]'))nav.addEventListener('click',e=>{e.preventDefault();go(nav.dataset.nav);});
$('#filter-all').onclick=()=>selectFilter('all');$('#filter-todo').onclick=()=>selectFilter('todo');$('#open-all').onclick=()=>{for(const d of document.querySelectorAll('.lesson:not([hidden]) .fold'))d.open=true;};$('#close-all').onclick=()=>{for(const d of document.querySelectorAll('.fold'))d.open=false;};
$('#resume').onclick=()=>go(state.last&&!state.completed[state.last]?state.last:ids.find(id=>!state.completed[id])||ids[0]);
// Sidebar layout is saved separately from learning progress.
const sidebarKey='analysis2-linear-algebra-sidebar-v1';
const mobileLayout=matchMedia('(max-width:680px)');
const layout=$('.layout'), sidebar=$('#sidebar'), menuToggle=$('#menu-toggle'), resizeHandle=$('#sidebar-resize');
let sidebarPrefs={collapsed:false,width:null};
try{
  const saved=JSON.parse(localStorage.getItem(sidebarKey)||'null');
  if(saved&&typeof saved==='object'){
    sidebarPrefs.collapsed=saved.collapsed===true;
    sidebarPrefs.width=Number.isFinite(saved.width)?saved.width:null;
  }
}catch(e){}
let mobileOpen=false, drag=null;
const minWidth=200, collapseThreshold=72;
function maximumWidth(){return Math.max(minWidth,Math.min(520,Math.floor(layout.getBoundingClientRect().width*0.53),Math.floor(layout.getBoundingClientRect().width-320)));}
function clampWidth(width){return Math.max(minWidth,Math.min(maximumWidth(),Math.round(width)));}
function effectiveWidth(){return clampWidth(sidebarPrefs.width??(innerWidth<=900?235:280));}
function saveSidebar(){try{localStorage.setItem(sidebarKey,JSON.stringify(sidebarPrefs));}catch(e){}}
function renderSidebar(){
  const mobile=mobileLayout.matches;
  const collapsed=drag?drag.previewWidth<=collapseThreshold:sidebarPrefs.collapsed;
  const expanded=mobile?mobileOpen:!collapsed;
  layout.classList.toggle('sidebar-collapsed',!mobile&&!expanded);
  sidebar.classList.toggle('open',mobile&&expanded);
  const width=drag?Math.max(0,drag.previewWidth):effectiveWidth();
  layout.classList.toggle('sidebar-preview-narrow',!mobile&&expanded&&!!drag&&width<minWidth);
  layout.style.setProperty('--sidebar',width+'px');
  const label=expanded?'목차 숨기기':'목차 보기';
  menuToggle.setAttribute('aria-expanded',String(expanded));
  menuToggle.setAttribute('aria-label',label);
  menuToggle.title=label;
  $('#menu-toggle-text').textContent=label;
  resizeHandle.setAttribute('aria-valuemax',String(maximumWidth()));
  resizeHandle.setAttribute('aria-valuenow',String(expanded?width:0));
  resizeHandle.setAttribute('aria-valuetext',expanded?width+' 픽셀':'접힘');
  resizeHandle.setAttribute('aria-label',expanded?'커리큘럼 사이드바 너비 조절':'오른쪽으로 드래그하여 목차 열기');
  resizeHandle.title=expanded?'좌우 드래그 · 왼쪽 끝으로 끌면 숨기기':'오른쪽으로 드래그하여 목차 열기';
}
function closeMobileSidebar(){if(mobileLayout.matches){mobileOpen=false;renderSidebar();}}
function toggleSidebar(){
  if(mobileLayout.matches){mobileOpen=!mobileOpen;}
  else{sidebarPrefs.collapsed=!sidebarPrefs.collapsed;saveSidebar();}
  renderSidebar();
}
function setSidebarWidth(width){sidebarPrefs.width=clampWidth(width);renderSidebar();}
menuToggle.onclick=toggleSidebar;
resizeHandle.addEventListener('pointerdown',e=>{
  if(mobileLayout.matches||e.button!==0)return;
  e.preventDefault();
  const width=sidebarPrefs.collapsed?0:effectiveWidth();
  drag={id:e.pointerId,startX:e.clientX,width,previewWidth:width};
  resizeHandle.setPointerCapture(e.pointerId);
  document.body.classList.add('sidebar-resizing');
});
resizeHandle.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const raw=drag.width+e.clientX-drag.startX;
  drag.previewWidth=Math.max(0,Math.min(maximumWidth(),Math.round(raw)));
  renderSidebar();
});
function finishResize(e,commit=true){
  if(!drag||(e&&e.pointerId!==drag.id))return;
  const width=drag.previewWidth;
  drag=null;document.body.classList.remove('sidebar-resizing');
  if(commit){
    sidebarPrefs.collapsed=width<=collapseThreshold;
    if(!sidebarPrefs.collapsed)sidebarPrefs.width=clampWidth(width);
    saveSidebar();
  }
  renderSidebar();
}
resizeHandle.addEventListener('pointerup',e=>finishResize(e));
resizeHandle.addEventListener('pointercancel',e=>finishResize(e,false));
resizeHandle.addEventListener('lostpointercapture',e=>finishResize(e,false));
resizeHandle.addEventListener('keydown',e=>{
  let width=sidebarPrefs.collapsed?0:effectiveWidth();
  if(e.key==='ArrowLeft')width-=e.shiftKey?40:10;
  else if(e.key==='ArrowRight')width=sidebarPrefs.collapsed?effectiveWidth():width+(e.shiftKey?40:10);
  else if(e.key==='Home')width=0;
  else if(e.key==='End')width=maximumWidth();
  else return;
  e.preventDefault();
  sidebarPrefs.collapsed=width<minWidth;
  if(!sidebarPrefs.collapsed)setSidebarWidth(width);
  else renderSidebar();
  saveSidebar();
});
resizeHandle.addEventListener('dblclick',()=>{sidebarPrefs.width=null;sidebarPrefs.collapsed=false;renderSidebar();saveSidebar();});
mobileLayout.addEventListener('change',()=>{finishResize(null,false);mobileOpen=false;renderSidebar();});
window.addEventListener('resize',renderSidebar);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mobileOpen){closeMobileSidebar();menuToggle.focus();}});
renderSidebar();
$('#backup').onclick=()=>{const blob=new Blob([JSON.stringify({...state,version:1,course:'linear-algebra'},null,2)],{type:'application/json'});const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='linear-algebra-progress.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);toast('진도를 내보냈습니다.');};
$('#restore').onclick=()=>$('#restore-input').click();$('#restore-input').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;const parsed=JSON.parse(await file.text());if(parsed.course!=='linear-algebra'||parsed.version!==1)throw new Error('Invalid');const incoming=normalize(parsed);if(!confirm('불러온 진도로 현재 완료 상태와 메모를 교체할까요?'))return;state=incoming;persist();syncNotes();refresh();toast('진도를 불러왔습니다.');}catch(err){toast('올바른 진도 백업 파일을 선택해 주세요.');}finally{e.target.value='';}};
const io=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===entry.target.dataset.id));}},{rootMargin:'-15% 0px -70% 0px'});cards.forEach(c=>io.observe(c));syncNotes();refresh();
