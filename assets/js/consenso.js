/* L2 Traslochi - avviso cookie e statistiche (25/12/2026), come da manuale Studio Digital Italia.
   Microsoft Clarity e Google Analytics 4 partono SOLO dopo il consenso. I codici sono pubblici, non sono password.
   Con i due codici vuoti e' tutto spento. "Rifiuta" e la X valgono come no. La scelta dura 6 mesi.
   In fondo a ogni pagina compare "Preferenze cookie" per cambiare idea. */
(function(){
  var EN=/^en/i.test(document.documentElement.lang), CLARITY='zyp0y2gszf', GOOGLE='G-TLNJRL30Z7';
  if(!CLARITY && !GOOGLE) return;
  var NOME='l2t_cookie', VER=1, DURATA=180*864e5, partite=false;
  function leggi(){ try{ var v=JSON.parse(localStorage.getItem(NOME)); return v && v.ver===VER && Date.now()-v.quando<DURATA ? v : null; }catch(e){ return null; } }
  function carica(src){ var s=document.createElement('script'); s.async=true; s.src=src; document.head.appendChild(s); }
  function avvia(v){
    if(partite) return; partite=true;
    if(v.clarity && CLARITY){ window.clarity=window.clarity||function(){ (window.clarity.q=window.clarity.q||[]).push(arguments); }; carica('https://www.clarity.ms/tag/'+CLARITY); }
    if(v.google && GOOGLE){ window.dataLayer=window.dataLayer||[]; window.gtag=function(){ window.dataLayer.push(arguments); }; window.gtag('js',new Date()); window.gtag('config',GOOGLE); carica('https://www.googletagmanager.com/gtag/js?id='+GOOGLE); }
  }
  function pulisci(){ /* toglie i cookie statistici quando si cambia idea */
    document.cookie.split(';').forEach(function(c){ var n=c.split('=')[0].trim(); if(!/^(_ga|_clck|_clsk)/.test(n)) return;
      ['','; domain='+location.hostname,'; domain=.'+location.hostname.replace(/^www\./,'')].forEach(function(d){ document.cookie=n+'=; max-age=0; path=/'+d; }); });
  }
  function salva(clarity,google){
    var v={ver:VER,quando:Date.now(),clarity:clarity,google:google};
    try{ localStorage.setItem(NOME,JSON.stringify(v)); }catch(e){}
    var b=document.getElementById('l2-ck'); if(b) b.remove();
    if(partite){ pulisci(); location.reload(); return; }
    if(clarity||google) avvia(v); else pulisci();
  }
  function mostra(fuoco){
    if(document.getElementById('l2-ck')) return;
    var p=leggi()||{}, d=document.createElement('div');
    d.id='l2-ck'; d.setAttribute('role','region'); d.setAttribute('aria-label',EN?'Cookie choice':'Scelta sui cookie');
    d.innerHTML=EN?'<button type="button" class="x" aria-label="Close and decline">&times;</button><p>We would like to use statistics cookies to understand how the site is used. They only start if you say yes. <a href="/privacy.html#cookie">Privacy and cookies (in Italian)</a></p><div class="det" hidden><label><input type="checkbox" data-k="clarity"> Microsoft Clarity: how pages are used</label><label><input type="checkbox" data-k="google"> Google Analytics: how many visits and from where</label></div><div class="sc"><button type="button" class="no">Decline</button><button type="button" class="si">Accept</button></div><button type="button" class="pers" aria-expanded="false">Customize</button>':'<button type="button" class="x" aria-label="Chiudi e rifiuta">&times;</button><p>Vorremmo usare cookie statistici per capire come viene usato il sito. Senza il tuo s\u00ec non partono. <a href="/privacy.html#cookie">Privacy e cookie</a></p>'+
      '<div class="det" hidden><label><input type="checkbox" data-k="clarity"> Microsoft Clarity: come si usano le pagine</label><label><input type="checkbox" data-k="google"> Google Analytics: quante visite e da dove</label></div>'+
      '<div class="sc"><button type="button" class="no">Rifiuta</button><button type="button" class="si">Accetta</button></div><button type="button" class="pers" aria-expanded="false">Personalizza</button>';
    var det=d.querySelector('.det'), cl=d.querySelector('[data-k=clarity]'), go=d.querySelector('[data-k=google]'), pers=d.querySelector('.pers');
    cl.checked=!!p.clarity; go.checked=!!p.google;
    pers.onclick=function(){ if(det.hidden){ det.hidden=false; pers.textContent=EN?'Save these choices':'Salva queste scelte'; pers.setAttribute('aria-expanded','true'); } else salva(cl.checked,go.checked); };
    d.querySelector('.no').onclick=d.querySelector('.x').onclick=function(){ salva(false,false); };
    d.querySelector('.si').onclick=function(){ salva(true,true); };
    document.body.appendChild(d); if(fuoco) d.querySelector('.no').focus();
  }
  var st=document.createElement('style');
  st.textContent='#l2-ck{position:fixed;z-index:1000;left:18px;bottom:18px;width:min(430px,calc(100vw - 36px));max-height:80vh;overflow:auto;padding:18px;background:#fff;color:#2D3748;border:1px solid #E2E8F0;border-radius:14px;box-shadow:0 12px 34px rgba(26,32,44,.22);font-size:15px;line-height:1.45;box-sizing:border-box}'+
    '#l2-ck p{margin:0 30px 0 0}#l2-ck a{color:#2B6CB0;text-decoration:underline}#l2-ck button{font:inherit;cursor:pointer;box-shadow:none}#l2-ck .x{position:absolute;top:2px;right:2px;width:44px;height:44px;padding:0;border:0;background:none;color:#2D3748;font-size:24px}'+
    '#l2-ck .sc{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}#l2-ck .sc button{min-height:46px;padding:8px;border:0;border-radius:10px;background:#1f3957;color:#fff;font-weight:700}#l2-ck .sc button:hover{background:#2B6CB0}'+
    '#l2-ck .pers,.l2-ckp{min-height:40px;padding:0;border:0;background:none;color:inherit;text-decoration:underline}#l2-ck .pers:hover,.l2-ckp:hover{background:none;color:#2B6CB0;box-shadow:none}#l2-ck label{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #E2E8F0}#l2-ck .det{margin-top:12px}#l2-ck input{width:20px;height:20px;flex:none}'+
    '.l2-ckp{font:inherit;min-height:0;cursor:pointer;box-shadow:none}@media (max-width:760px){#l2-ck{left:10px;right:10px;width:auto;bottom:calc(76px + env(safe-area-inset-bottom));padding:12px 14px 2px;font-size:14px}}';
  function via(){
    document.head.appendChild(st);
    var f=document.querySelector('.footer-html-inner p');
    if(f){ f.appendChild(document.createTextNode(' - ')); var b=document.createElement('button'); b.type='button'; b.className='l2-ckp'; b.textContent=EN?'Cookie preferences':'Preferenze cookie'; b.onclick=function(){ mostra(true); }; f.appendChild(b); }
    var v=leggi(); if(v) avvia(v); else mostra(false);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',via); else via();
})();
