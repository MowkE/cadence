// Home page: pick the right installer, and on a phone turn the download into
// "get this link onto my computer". No tracking, nothing is sent anywhere.
(function(){
  var REL='https://github.com/MowkE/cadence/releases/latest/download/';
  var FILES={mac:'Cadence-mac-arm64.dmg',win:'Cadence-win-x64-Setup.exe',linux:'Cadence-linux-x86_64.AppImage'};
  var NAMES={mac:'Mac',win:'Windows',linux:'Linux'};
  var SITE='https://samahith.me/cadence/';
  var ua=navigator.userAgent||'',root=document.documentElement;
  var $=function(id){return document.getElementById(id);};
  var android=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
  var phone=android||ios;
  var inapp=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|BytedanceWebview|Snapchat/i.test(ua);
  var os=/Windows/i.test(ua)?'win':/Linux|X11|CrOS/i.test(ua)&&!android?'linux':'mac';

  if(!phone){
    $('get').href=REL+FILES[os];$('get-label').textContent='Download for '+NAMES[os];
    var mine=$('os-'+os);if(mine)mine.classList.add('mine');
    return;
  }
  root.classList.add('is-phone');
  var text='Cadence, floating lyrics for your desktop. Open this on your computer.';
  var flash=function(el,msg){var was=el.textContent;el.textContent=msg;setTimeout(function(){el.textContent=was;},1800);};
  var copy=function(el){
    var done=function(){flash(el,'Copied');},fail=function(){window.prompt('Copy this link',SITE);};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(SITE).then(done,fail);else fail();
  };
  var send=$('send');
  // No share sheet (most Android in-app browsers): the main button copies instead.
  var drop=$('drop');drop.textContent=ios?'AirDrop it':'Quick Share it';
  if(!navigator.share){$('send-label').textContent='Copy the link';$('copy').hidden=true;drop.hidden=true;$('copy').parentNode.hidden=true;}
  // The web cannot open AirDrop by itself. This opens the share sheet, where it is one tap away.
  drop.addEventListener('click',function(){navigator.share({url:SITE}).catch(function(){});});
  send.addEventListener('click',function(){
    if(navigator.share)navigator.share({title:'Cadence',text:text,url:SITE}).catch(function(){});
    else copy($('send-label'));
  });
  $('copy').addEventListener('click',function(){copy($('copy'));});
  $('mail').href='mailto:?subject='+encodeURIComponent('Cadence, for my computer')+'&body='+encodeURIComponent(text+'\n\n'+SITE);

  // The reminder card as a real picture: drawn here, then saved or handed to the share sheet.
  var draw=function(){
    var W=1080,H=960,c=document.createElement('canvas');c.width=W;c.height=H;
    var x=c.getContext('2d'),F='Manrope,system-ui,sans-serif';
    x.fillStyle='#1d1d1b';x.fillRect(0,0,W,H);
    var img=document.querySelector('.card-top img');
    try{x.save();x.beginPath();x.arc(150,190,70,0,Math.PI*2);x.clip();x.drawImage(img,80,120,140,140);x.restore();}catch(e){x.restore();}
    x.textBaseline='alphabetic';
    x.fillStyle='#f4f1ea';x.font='700 76px '+F;x.fillText('cadence',250,216);
    x.fillStyle='#c9c6bb';x.font='500 46px '+F;x.fillText('Lyrics that float over your desktop',80,380);
    x.font='500 40px '+F;x.fillText('Open on your computer',80,620);
    x.fillStyle='#f4f1ea';x.font='700 92px '+F;x.fillText('samahith.me/cadence',80,730);
    x.fillStyle='#c9c6bb';x.font='500 42px '+F;x.fillText('Mac, Windows and Linux. Free.',80,810);
    return c;
  };
  var saving=false;
  var save=function(el,was){
    if(saving)return;saving=true;
    var end=function(msg){el.textContent=msg;setTimeout(function(){el.textContent=was;saving=false;},1800);};
    var go=function(){
      draw().toBlob(function(blob){
        if(!blob)return end('Screenshot the card instead');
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
  var hint=document.querySelector('.phone.keep .note');
  $('save').addEventListener('click',function(){save($('save'),'Save a reminder');});
  $('card').addEventListener('click',function(){save(hint,'Tap the card to save it as a picture.');});
  $('card').addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();$('card').click();}});

  if(inapp){
    root.classList.add('is-inapp');
    var out=$('open-out');
    if(android)out.href='intent://samahith.me/cadence/#Intent;scheme=https;S.browser_fallback_url='+encodeURIComponent(SITE)+';end';
    else if(ios)out.href='x-safari-'+SITE;
    else out.hidden=true;
  }
})();
