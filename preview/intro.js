/* Roux's entrance video: once per session, muted autoplay, Skip + sound toggle,
   reduced-motion aware, lazy-loaded, and it gets out of the way if anything fails. */
(function(){
  var root=document.documentElement, KEY='rouxsIntroSeen';
  if(!root.classList.contains('intro-on')){var el=document.getElementById('intro'); if(el) el.remove(); return;}
  var box=document.getElementById('intro'); if(!box){root.classList.remove('intro-on');return;}
  var video=box.querySelector('video'), skip=box.querySelector('[data-intro-skip]'),
      sound=box.querySelector('[data-intro-sound]'), enter=box.querySelector('[data-intro-enter]');
  var closed=false, started=false, endTimer=null;
  function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
  function close(){
    if(closed) return; closed=true; mark(); clearTimeout(endTimer);
    box.classList.add('is-closing');
    setTimeout(function(){
      root.classList.remove('intro-on'); box.remove();
      var main=document.getElementById('main'); if(main){main.setAttribute('tabindex','-1');main.focus({preventScroll:true});}
    },600);
    try{video.pause()}catch(e){}
  }
  var portrait=window.innerHeight>window.innerWidth*1.15;
  var src=portrait?box.getAttribute('data-src-portrait'):box.getAttribute('data-src-landscape');
  var poster=portrait?box.getAttribute('data-poster-portrait'):box.getAttribute('data-poster-landscape');
  box.style.backgroundImage='url("'+poster+'")';
  video.poster=poster; video.muted=true; video.playsInline=true;
  skip.addEventListener('click',close);
  enter.addEventListener('click',function(e){e.preventDefault();close();});
  box.querySelector('[data-intro-order]').addEventListener('click',function(){mark();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!closed)close();});
  sound.addEventListener('click',function(){
    video.muted=!video.muted; sound.setAttribute('aria-pressed',String(!video.muted));
    sound.querySelector('span').textContent=video.muted?'Sound on':'Sound off';
    if(!video.muted&&video.paused&&!video.ended){video.play().catch(function(){});}
  });
  video.addEventListener('playing',function(){started=true;});
  // If playback freezes mid-way (network), don't keep the visitor waiting: close after 5 s without progress.
  var lastT=-1, still=0, guard=setInterval(function(){
    if(closed){clearInterval(guard);return;}
    if(!started||video.ended){return;}
    if(video.currentTime===lastT){ if((still+=1)>=5){clearInterval(guard);close();} } else {still=0;lastT=video.currentTime;}
  },1000);
  video.addEventListener('ended',function(){
    box.classList.add('is-ended'); enter.focus({preventScroll:true});
    endTimer=setTimeout(close,5000);   // the end card already holds ~4 s in the video; then step aside on its own
  });
  video.addEventListener('error',close);
  skip.focus({preventScroll:true});
  // Lazy-load the file only now, after the page has parsed.
  function load(){
    if(closed) return;
    var s=document.createElement('source'); s.src=src; s.type='video/mp4';
    s.addEventListener('error',close); video.appendChild(s); video.load();
    var p=video.play(); if(p&&p.catch) p.catch(close);
    setTimeout(function(){if(!started&&!closed) close();},6000); // slow network: don't hold the page hostage
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',load); else load();
})();
