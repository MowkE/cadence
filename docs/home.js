// Home page: pick the right installer, and on a phone turn the download into
// "get this link onto my computer". No tracking, nothing is sent anywhere.
(function(){
  var REL='https://github.com/MowkE/cadence/releases/latest/download/';
  var FILES={mac:'Cadence-mac-arm64.dmg',win:'Cadence-win-x64-Setup.exe',linux:'Cadence-linux-x86_64.AppImage'};
  var NAMES={mac:'Mac',win:'Windows',linux:'Linux'};
  var SITE='https://cadenceplay.me/';
  var ua=navigator.userAgent||'',root=document.documentElement;
  var $=function(id){return document.getElementById(id);};
  var android=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var phone=root.classList.contains('is-phone');  // decided in the page's head
  var inapp=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat/i.test(ua);
  var os=/Windows/i.test(ua)?'win':/Linux|X11|CrOS/i.test(ua)&&!android?'linux':'mac';

  if(!phone){
    $('get').href=REL+FILES[os];$('get-label').textContent='Download for '+NAMES[os];
    var mine=$('os-'+os);if(mine)mine.classList.add('mine');
    return;
  }
  var TICK='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var text='Cadence, floating lyrics for your desktop. Open this on your computer.';
  var flash=function(el,msg){var was=el.innerHTML;if(el.id==='copy')el.innerHTML=TICK;else el.textContent=msg;setTimeout(function(){el.innerHTML=was;},1800);};
  var copy=function(el){
    var done=function(){flash(el,'Copied');},fail=function(){window.prompt('Copy this link',SITE);};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(SITE).then(done,fail);else fail();
  };
  // Both send buttons, top and bottom, do the same thing.
  // No share sheet (most Android in-app browsers): they copy the link instead, and say so.
  if(!navigator.share){$('copy').hidden=true;$('copy').parentNode.classList.add('one');}
  ['send','send-2'].forEach(function(id){
    var button=$(id),label=button.firstElementChild;
    if(!navigator.share)label.textContent='Copy the link';
    button.addEventListener('click',function(){
      if(navigator.share)navigator.share({title:'Cadence',text:text,url:SITE}).catch(function(){});
      else copy(label);
    });
  });
  $('copy').addEventListener('click',function(){copy($('copy'));});
  $('mail').href='mailto:?subject='+encodeURIComponent('Cadence, for my computer')+'&body='+encodeURIComponent(text+'\n\n'+SITE);

  // A reminder as a real picture: drawn here, then saved or handed to the share sheet.
  var draw=function(){
    var W=1080,H=960,c=document.createElement('canvas');c.width=W;c.height=H;
    var x=c.getContext('2d'),F='Manrope,system-ui,sans-serif';
    x.fillStyle='#1d1d1b';x.fillRect(0,0,W,H);
    var img=document.querySelector('.brand img');
    try{x.save();x.beginPath();x.arc(150,190,70,0,Math.PI*2);x.clip();x.drawImage(img,80,120,140,140);x.restore();}catch(e){x.restore();}
    x.textBaseline='alphabetic';
    x.fillStyle='#f4f1ea';x.font='700 76px '+F;x.fillText('cadence',250,216);
    x.fillStyle='#c9c6bb';x.font='500 46px '+F;x.fillText('Lyrics that float over your desktop',80,380);
    x.font='500 40px '+F;x.fillText('Open on your computer',80,620);
    x.fillStyle='#f4f1ea';x.font='700 92px '+F;x.fillText('cadenceplay.me',80,730);
    x.fillStyle='#c9c6bb';x.font='500 42px '+F;x.fillText('Mac, Windows and Linux. Free.',80,810);
    return c;
  };
  var saving=false;
  var save=function(el,was){
    if(saving)return;saving=true;
    var end=function(msg){el.textContent=msg;setTimeout(function(){el.textContent=was;saving=false;},1800);};
    var go=function(){
      draw().toBlob(function(blob){
        if(!blob)return end('That did not work');
        var file;try{file=new File([blob],'cadence.png',{type:'image/png'});}catch(e){}
        // iPhone: the share sheet has Save Image and AirDrop. Android: a plain download lands in the gallery.
        if(ios&&file&&navigator.canShare&&navigator.canShare({files:[file]})){
          navigator.share({files:[file]}).then(function(){end('Saved');},function(){end(was);});return;
        }
        var a=document.createElement('a'),u=URL.createObjectURL(blob);
        a.href=u;a.download='cadence.png';document.body.appendChild(a);a.click();a.remove();
        setTimeout(function(){URL.revokeObjectURL(u);},4000);end('Saved');
      },'image/png');
    };
    if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('700 76px Manrope'),document.fonts.load('500 46px Manrope')]).then(go,go);else go();
  };
  $('save').addEventListener('click',function(){save($('save'),'Save it as a picture');});

  if(inapp){
    root.classList.add('is-inapp');
    var out=$('open-out');
    if(android)out.href='intent://cadenceplay.me/#Intent;scheme=https;S.browser_fallback_url='+encodeURIComponent(SITE)+';end';
    else if(ios)out.href='x-safari-'+SITE;
    else out.hidden=true;
  }

  // The four pictures: a still, then a silent loop over it. The first still is already loading (see its <picture>), the
  // others load as people get near. A still says it all by itself, so where a loop can't or shouldn't play, it just stays.
  var calm=window.matchMedia('(prefers-reduced-motion: reduce)'),net=navigator.connection||{},updates=[];
  var slow=function(){return net.saveData||/2g|3g/.test(net.effectiveType||'');};
  // Some iPhone apps only play video full screen. They say so here, and get the still.
  var fullOnly=/iPhone|iPod/.test(ua)&&window.matchMedia('not all and (-webkit-video-playable-inline)').matches;
  [].forEach.call(document.querySelectorAll('.scene'),function(box){
    var img=box.querySelector('img'),still=img.getAttribute('data-still'),clip=null,ready=false,seen=false,failed=fullOnly;
    var update=function(){
      var play=ready&&seen&&!calm.matches&&!document.hidden;
      if(play&&!clip&&!failed&&!slow()){
        clip=document.createElement('video');
        ['muted','loop','playsinline','webkit-playsinline','disablepictureinpicture','disableremoteplayback'].forEach(function(name){clip.setAttribute(name,'');});
        clip.setAttribute('preload','none');clip.setAttribute('aria-hidden','true');clip.muted=true;
        clip.addEventListener('playing',function(){if(!this.paused)this.className='on';});
        clip.addEventListener('error',function(){failed=true;if(clip)box.removeChild(clip);clip=null;});
        clip.src=box.getAttribute('data-clip');box.appendChild(clip);
      }
      if(!clip)return;
      if(calm.matches)clip.className='';
      if(!play){clip.pause();return;}
      var going=clip.play();if(going&&going.catch)going.catch(function(){});  // refused, as in Low Power Mode: the still stays
    };
    var arrived=function(){ready=true;update();};
    var load=function(){
      img.addEventListener('load',function(){if(img.naturalWidth>1)arrived();});img.addEventListener('error',arrived);
      if((img.currentSrc||'').indexOf(still.replace('./','/'))<0)img.src=still;else if(img.complete)arrived();
    };
    if(!window.IntersectionObserver){load();return;}  // old Safari gets the stills
    updates.push(update);
    var last=function(list){return list[list.length-1].isIntersecting;};
    var near=new IntersectionObserver(function(list){if(last(list)){near.disconnect();load();}},{rootMargin:'600px 0px'});near.observe(box);
    new IntersectionObserver(function(list){seen=last(list);update();}).observe(box);
  });
  var all=function(){updates.forEach(function(update){update();});};
  document.addEventListener('visibilitychange',all);window.addEventListener('pageshow',all);window.addEventListener('focus',all);
  if(calm.addEventListener)calm.addEventListener('change',all);else if(calm.addListener)calm.addListener(all);
})();
