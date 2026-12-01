/* Carosello recensioni: scorrimento automatico lento, pausa al passaggio, frecce */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.l2-rev').forEach(function(box){
    var t=box.querySelector('.l2-rev-track'); if(!t) return;
    function step(dir){var c=t.querySelector('.l2-rev-card'); if(!c) return; var w=c.getBoundingClientRect().width+18;
      if(dir>0 && t.scrollLeft+t.clientWidth>=t.scrollWidth-5){t.scrollTo({left:0});} else {t.scrollBy({left:dir*w});}}
    var p=box.querySelector('[data-dir="-1"]'), n=box.querySelector('[data-dir="1"]');
    if(p) p.addEventListener('click',function(){step(-1)}); if(n) n.addEventListener('click',function(){step(1)});
    if(reduce) return;
    var paused=false; ['mouseenter','focusin','touchstart'].forEach(function(e){box.addEventListener(e,function(){paused=true},{passive:true})});
    ['mouseleave','focusout'].forEach(function(e){box.addEventListener(e,function(){paused=false})});
    setInterval(function(){ if(!paused && !document.hidden) step(1); },5000);
  });
})();

/* Comparsa al scroll, contatori, barra contatto mobile */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els=document.querySelectorAll('.l2 [data-rv]');
  if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in')});}
  else{
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(e,i){var d=e.getAttribute('data-rv');if(d)e.style.transitionDelay=d+'ms';io.observe(e);});
  }
  var nums=document.querySelectorAll('[data-count]');
  function run(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,suf=el.getAttribute('data-suffix')||'',t0=null;
    if(reduce){el.textContent=to.toFixed(dec).replace('.',',')+suf;return;}
    function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400),v=to*(1-Math.pow(1-p,3));el.textContent=v.toFixed(dec).replace('.',',')+suf;if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
  if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){run(x.target);io2.unobserve(x.target);}})});nums.forEach(function(n){io2.observe(n)});}else nums.forEach(run);
  var bar=document.querySelector('.l2-mbar');
  if(bar){var hero=document.querySelector('.l2-hero');window.addEventListener('scroll',function(){var lim=hero?hero.offsetHeight*.7:300;bar.classList.toggle('show',window.scrollY>lim)},{passive:true});}
})();

/* Box a scorrimento laterale su mobile: pallini di posizione */
(function(){
  document.querySelectorAll('.l2 .l2-steps,.l2 .l2-grid3,.l2 .l2-gallery').forEach(function(t){
    var items=t.children; if(items.length<2) return;
    var d=document.createElement('div'); d.className='l2-dots'; d.setAttribute('aria-hidden','true');
    for(var i=0;i<items.length;i++){(function(i){var b=document.createElement('button');b.type='button';b.tabIndex=-1;
      b.addEventListener('click',function(){t.scrollTo({left:items[i].offsetLeft-t.offsetLeft-20,behavior:'smooth'})});d.appendChild(b);})(i);}
    t.parentNode.insertBefore(d,t.nextSibling);
    function upd(){var w=items[0].getBoundingClientRect().width+14,k=Math.round(t.scrollLeft/w);
      if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)k=items.length-1;
      for(var j=0;j<d.children.length;j++)d.children[j].classList.toggle('on',j===k);}
    t.addEventListener('scroll',upd,{passive:true}); upd();
  });
})();

/* Header mobile: riappare con un leggero scroll verso l'alto */
(function(){
  var h=document.getElementById('masthead'); if(!h) return;
  var mq=window.matchMedia('(max-width:1024px)'), last=window.scrollY, H=0, b=document.body;
  function off(){b.classList.remove('l2-hdr-fix','l2-hdr-show');b.style.paddingTop='';}
  function on(){ if(!mq.matches){off();return;}
    var y=window.scrollY; if(!b.classList.contains('l2-hdr-fix')) H=h.offsetHeight;
    if(y<=H){off();}
    else{ if(!b.classList.contains('l2-hdr-fix')){b.style.paddingTop=H+'px';b.classList.add('l2-hdr-fix');}
      if(y<last-6)b.classList.add('l2-hdr-show'); else if(y>last+6)b.classList.remove('l2-hdr-show'); }
    if(Math.abs(y-last)>6)last=y;
  }
  window.addEventListener('scroll',on,{passive:true}); window.addEventListener('resize',on);
})();
