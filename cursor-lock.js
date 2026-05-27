/**
 * Permanent custom cursor — native OS cursor never shown on desktop.
 * Load before other scripts; safe to call init multiple times.
 */
(function initVACursorLock(){
  if(window.__vaCursorLockInit)return;
  window.__vaCursorLockInit=true;

  if(window.matchMedia('(hover: none)').matches)return;

  const html=document.documentElement;
  const body=document.body;
  html.classList.add('va-cursor-desktop');

  let mx=innerWidth*0.5,my=innerHeight*0.5;
  let ringX=mx,ringY=my;
  let root,dot,ring;

  const HOVER_SEL='a,button,[role="button"],input,textarea,select,label,.ncard,.sbtn,.step,.sdot,.nav-links a,.logo,.footer-links a,.footer-social a';

  function bindElements(){
    root=document.getElementById('custom-cursor');
    dot=document.getElementById('cur');
    ring=document.getElementById('cur-r');
    if(root){
      root.classList.remove('is-hidden');
      root.style.opacity='1';
      root.style.visibility='visible';
    }
    if(dot||ring)body.classList.add('va-cursor-on');
    paint();
  }

  function paint(){
    if(root){
      root.style.setProperty('--cx',mx+'px');
      root.style.setProperty('--cy',my+'px');
    }
    if(dot){
      dot.style.transform=`translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
    }
    if(ring&&!root){
      ring.style.transform=`translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
    }
    window.__vaCursor={mx,my,ringX,ringY};
  }

  function setPos(x,y){
    if(Number.isFinite(x))mx=x;
    if(Number.isFinite(y))my=y;
    paint();
  }

  function suppressNative(){
    html.style.setProperty('cursor','none','important');
    body.style.setProperty('cursor','none','important');
    if(root){
      root.classList.remove('is-hidden');
      root.style.opacity='1';
      root.style.visibility='visible';
    }
    if(dot||ring)body.classList.add('va-cursor-on');
  }

  function onMove(e){
    if(!Number.isFinite(e.clientX)||!Number.isFinite(e.clientY))return;
    setPos(e.clientX,e.clientY);
    if(root&&e.target&&e.target.closest){
      root.classList.toggle('is-hover',!!e.target.closest(HOVER_SEL));
    }
    suppressNative();
  }

  function onWheel(e){
    if(Number.isFinite(e.clientX)&&Number.isFinite(e.clientY)&&(e.clientX||e.clientY)){
      setPos(e.clientX,e.clientY);
    }
    suppressNative();
  }

  window.vaLockCursor=(x,y)=>{
    setPos(x,y);
    suppressNative();
  };

  ['pointermove','pointerdown','pointerover','mousemove','mousedown'].forEach(ev=>{
    document.addEventListener(ev,onMove,{passive:true,capture:true});
  });
  document.addEventListener('wheel',onWheel,{passive:true,capture:true});
  window.addEventListener('wheel',onWheel,{passive:true,capture:true});

  function tick(){
    suppressNative();
    if(ring&&!root){
      ringX+=(mx-ringX)*0.14;
      ringY+=(my-ringY)*0.14;
      ring.style.transform=`translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
      if(window.__vaCursor){
        window.__vaCursor.ringX=ringX;
        window.__vaCursor.ringY=ringY;
      }
    }
    requestAnimationFrame(tick);
  }

  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',bindElements);
  }else{
    bindElements();
  }
  requestAnimationFrame(tick);
})();
