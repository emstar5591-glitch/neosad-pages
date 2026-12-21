(function(){
  var nav=document.querySelector('header .nav'),top=document.querySelector('header.top');
  if(!nav||!top)return;
  var css=document.createElement('style');
  css.textContent='.mbtn{display:none;flex:0 0 auto;align-items:center;justify-content:center;width:44px;height:44px;margin-left:8px;border:1px solid #d9dcec;border-radius:12px;background:#fff;color:#14162b;cursor:pointer;padding:0}'
  +'.mbtn span{position:relative;display:block;width:20px;height:2px;background:currentColor;border-radius:2px;transition:background .2s}'
  +'.mbtn span:before,.mbtn span:after{content:"";position:absolute;left:0;width:20px;height:2px;background:currentColor;border-radius:2px;transition:transform .25s,top .25s}'
  +'.mbtn span:before{top:-6px}.mbtn span:after{top:6px}'
  +'.mbtn[aria-expanded=true] span{background:transparent}.mbtn[aria-expanded=true] span:before{top:0;transform:rotate(45deg)}.mbtn[aria-expanded=true] span:after{top:0;transform:rotate(-45deg)}'
  +'.mpanel{display:none;position:absolute;left:0;right:0;top:100%;z-index:50;background:#fff;border-top:1px solid #eceef7;box-shadow:0 18px 32px rgba(20,22,43,.14);padding:8px clamp(16px,4vw,64px) 18px;max-height:calc(100vh - 80px);overflow:auto}'
  +'.mpanel.on{display:block}.mpanel a{display:block;padding:15px 4px;border-bottom:1px solid #eef0f8;font-size:17px;font-weight:600;color:#14162b}'
  +'.mpanel a[aria-current=page]{color:#5b3bff}.mpanel a.mcta{margin-top:14px;border:0;border-radius:14px;background:linear-gradient(90deg,#2b35d6,#7a4dff);color:#fff;text-align:center;font-weight:700}'
  +'body.mlock{overflow:hidden}';
  document.head.appendChild(css);
  if(getComputedStyle(top).position==='static')top.style.position='relative';
  var z=parseInt(getComputedStyle(top).zIndex,10);if(isNaN(z)||z<5)top.style.zIndex='5';
  var b=document.createElement('button');b.type='button';b.className='mbtn';b.setAttribute('aria-label','메뉴 열기');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mpanel');b.innerHTML='<span></span>';
  var pn=document.createElement('nav');pn.className='mpanel';pn.id='mpanel';pn.setAttribute('aria-label','모바일 메뉴');
  [].slice.call(nav.querySelectorAll('a')).forEach(function(a){var c=document.createElement('a');c.href=a.getAttribute('href');c.textContent=a.textContent.trim();
    var h=a.getAttribute('href');if(h&&h!=='/'&&location.pathname.indexOf(h)===0)c.setAttribute('aria-current','page');pn.appendChild(c)});
  var call=top.querySelector('.call');if(call){var m=document.createElement('a');m.className='mcta';m.href=call.getAttribute('href');m.textContent='상담 문의';pn.appendChild(m)}
  top.appendChild(b);top.appendChild(pn);
  function close(){pn.classList.remove('on');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','메뉴 열기')}
  b.addEventListener('click',function(){var o=!pn.classList.contains('on');pn.classList.toggle('on',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기')});
  pn.addEventListener('click',function(e){if(e.target.tagName==='A')close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  document.addEventListener('click',function(e){if(!top.contains(e.target))close()});
  function sync(){var hidden=getComputedStyle(nav).display==='none';b.style.display=hidden?'flex':'none';if(!hidden)close()}
  sync();window.addEventListener('resize',sync);
})();
