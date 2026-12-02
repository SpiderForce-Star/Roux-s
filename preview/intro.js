/* Roux's entrance film: try sound, fall back to muted autoplay, Skip or Escape leaves,
   and a file that fails or stalls drops straight into the site. */
(function(){
  var root=document.documentElement, KEY='rouxsIntroSeen';
  if(window.__rouxIntroWatch) clearTimeout(window.__rouxIntroWatch);

  function drop(el){
    root.classList.remove('intro-on','intro-portrait','intro-landscape');
    if(el) el.remove();
  }
  if(!root.classList.contains('intro-on')){drop(document.getElementById('intro'));return;}

  var box=document.getElementById('intro');
  if(!box){root.classList.remove('intro-on');return;}
  var video=box.querySelector('video'), skip=box.querySelector('[data-intro-skip]'),
      sound=box.querySelector('[data-intro-sound]');
  if(!video||!skip||!sound){drop(box);return;}

  var closed=false, started=false, waitingForGesture=false, stallTimer=null, startTimer=null, parked=[];

  function mark(){try{sessionStorage.setItem(KEY,'1')}catch(e){}}
  function parkPage(){
    var kids=document.body.children;
    for(var i=0;i<kids.length;i++){
      var n=kids[i];
      if(n===box) continue;
      n.setAttribute('inert','');
      n.setAttribute('aria-hidden','true');
      parked.push(n);
    }
  }
  function releasePage(){
    for(var i=0;i<parked.length;i++){
      parked[i].removeAttribute('inert');
      parked[i].removeAttribute('aria-hidden');
    }
    parked=[];
  }
  function unload(){
    try{video.pause()}catch(e){}
    video.muted=true;
    video.removeAttribute('src');
    var nodes=video.querySelectorAll('source');
    for(var i=0;i<nodes.length;i++) nodes[i].remove();
    try{video.load()}catch(e){}
  }
  function focusMain(){
    var main=document.getElementById('main');
    if(!main) return;
    main.setAttribute('tabindex','-1');
    try{main.focus({preventScroll:true})}catch(e){try{main.focus()}catch(err){}}
  }
  /* immediate: a failed or stalled file leaves at once. Otherwise fade into the site. */
  function close(immediate){
    if(closed) return;
    closed=true;
    mark();
    clearInterval(stallTimer);
    clearTimeout(startTimer);
    box.setAttribute('aria-hidden','true');
    releasePage();
    focusMain();
    function gone(){unload();drop(box);}
    if(immediate){gone();return;}
    try{video.pause();video.muted=true}catch(e){}
    box.classList.add('is-closing');
    setTimeout(gone,600);
  }
  function setSound(on){
    sound.setAttribute('aria-pressed', on?'true':'false');
    sound.textContent=on?'Sound off':'Tap to play with sound';
    box.classList.toggle('is-sound', !!on);
  }
  function armStall(){
    if(stallTimer) return;
    var last=-1, still=0;
    stallTimer=setInterval(function(){
      if(closed||video.ended){clearInterval(stallTimer);return;}
      if(!started||video.paused||waitingForGesture){still=0;return;}
      if(video.currentTime===last){ if(++still>=5){clearInterval(stallTimer);close(true);} }
      else {still=0;last=video.currentTime;}
    },1000);
  }
  function onPlaying(){
    started=true;
    waitingForGesture=false;
    setSound(!video.muted);
    armStall();
    if(document.activeElement===video||document.activeElement===document.body){
      try{skip.focus({preventScroll:true})}catch(e){}
    }
  }
  function playAttempt(wantSound){
    if(closed) return;
    if(wantSound){video.muted=false;video.removeAttribute('muted');}
    else {video.muted=true;video.setAttribute('muted','');}
    var pending=video.play();
    if(!pending||!pending.then){onPlaying();return;}
    pending.then(function(){ if(!closed) onPlaying(); }).catch(function(err){
      if(closed) return;
      var name=err&&err.name;
      if(wantSound&&(name==='NotAllowedError'||name==='AbortError')){playAttempt(false);return;}
      if(name==='NotAllowedError'){
        waitingForGesture=true;
        video.muted=true;
        video.setAttribute('muted','');
        video.preload='metadata';
        setSound(false);
        return;
      }
      close(true);
    });
  }

  try{
    parkPage();
    var portrait=root.classList.contains('intro-portrait');
    var src=box.getAttribute(portrait?'data-src-portrait':'data-src-landscape');
    var poster=box.getAttribute(portrait?'data-poster-portrait':'data-poster-landscape');
    if(poster) video.poster=poster;
    video.preload='metadata';
    video.playsInline=true;
    video.setAttribute('playsinline','');
    video.tabIndex=-1;
    var source=document.createElement('source');
    source.src=src;
    source.type='video/mp4';
    source.addEventListener('error', function(){close(true);});
    video.appendChild(source);
    video.addEventListener('error', function(){ if(!closed) close(true); });
    video.addEventListener('playing', onPlaying);
    video.addEventListener('ended', function(){close(false);});
    skip.addEventListener('click', function(){close(false);});
    sound.addEventListener('click', function(){
      if(closed) return;
      if(video.muted||video.paused||waitingForGesture){waitingForGesture=false;playAttempt(true);}
      else {video.muted=true;video.setAttribute('muted','');setSound(false);}
    });
    document.addEventListener('keydown', function(e){
      if(closed||e.key!=='Escape') return;
      e.preventDefault();
      close(false);
    });
    try{skip.focus({preventScroll:true})}catch(e){}
    startTimer=setTimeout(function(){
      if(!closed&&!started&&!waitingForGesture) close(true);
    },7000);
    video.load();
    playAttempt(true);
  }catch(e){
    close(true);
  }
})();
