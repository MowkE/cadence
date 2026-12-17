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
  if(!navigator.share){$('send-label').textContent='Copy the link';$('copy').hidden=true;$('copy').parentNode.classList.add('one');}
  send.addEventListener('click',function(){
    if(navigator.share)navigator.share({title:'Cadence',text:text,url:SITE}).catch(function(){});
    else copy($('send-label'));
  });
  $('copy').addEventListener('click',function(){copy($('copy'));});
  $('mail').href='mailto:?subject='+encodeURIComponent('Cadence, for my computer')+'&body='+encodeURIComponent(text+'\n\n'+SITE);

  if(inapp){
    root.classList.add('is-inapp');
    var out=$('open-out');
    if(android)out.href='intent://samahith.me/cadence/#Intent;scheme=https;S.browser_fallback_url='+encodeURIComponent(SITE)+';end';
    else if(ios)out.href='x-safari-'+SITE;
    else out.hidden=true;
  }
})();
