/* Erika Life — one header, one menu and one footer for every page */
(function(){
  var file=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  var HOME=(file==='index.html'||file==='');
  var WM='<span class="ek" role="img" aria-label="Erika"><svg aria-hidden="true"><use href="#wm"/></svg></span>';
  /* the journey, in the same order as the home page */
  var J=[['meet','Meet '+WM],['spirit','Feel the bounce'],['levels','Non-stop progress'],['mani','Three beats'],['classes','Next bounce experience'],['faq','Questions'],['nature','Back to nature'],['join','Daily life']];
  var href=function(id){return HOME?'#'+id:'index.html#'+id};
  var go=HOME?' data-go':'';
  var IG='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/></svg>';
  var TT='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-3.9-1.1v6.1c0 3.9-3.2 6.1-6.3 5.9-2.9-.2-5.1-2.6-5-5.5.1-3.3 3-5.8 6.4-5.3v3.2c-1.6-.4-3.2.6-3.3 2.1-.1 1.4 1 2.5 2.3 2.5 1.4 0 2.5-1 2.5-2.7V3h3.4z"/></svg>';
  var FB='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.4 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.7v3h2.6V21h3.1z"/></svg>';
  var YT='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path fill="currentColor" d="M10 9.2v5.6l4.8-2.8z"/></svg>';
  var SP='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M7.2 9.6c3.2-.9 6.6-.6 9.6 1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7.8 12.7c2.7-.7 5.4-.4 7.8.9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M8.5 15.5c2.1-.5 4.1-.3 6 .7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var SOC='<a href="https://www.instagram.com/erikalife.eg/" target="_blank" rel="noopener" aria-label="Erika on Instagram">'+IG+'</a><a href="https://www.tiktok.com/@erikalife.eg" target="_blank" rel="noopener" aria-label="Erika on TikTok">'+TT+'</a><a href="https://www.facebook.com/erikalife.eg" target="_blank" rel="noopener" aria-label="Erika on Facebook">'+FB+'</a><a href="https://www.youtube.com/@erikalife-eg" target="_blank" rel="noopener" aria-label="Erika on YouTube">'+YT+'</a><a href="https://open.spotify.com/user/31jziai2xhiauvsdm3swkz2acwku" target="_blank" rel="noopener" aria-label="Erika on Spotify">'+SP+'</a>';
  var cur=function(f){return f===file?' aria-current="page"':''};

  var css=''+
  '.sn{position:fixed;top:var(--snb,0px);left:0;right:0;z-index:80;display:flex;align-items:center;gap:12px;padding:12px max(4vw,16px);background:rgba(251,247,244,.97);box-shadow:0 1px 0 rgba(42,18,34,.08);color:#2A1222;font-family:"DM Sans",system-ui,sans-serif;transition:background .4s,color .4s,box-shadow .4s}'+
  '.sn a{color:inherit;text-decoration:none}'+
  '.sn .ek,.sf .ek,.snm .ek{display:inline-block;aspect-ratio:1388/590;vertical-align:middle}.sn .ek svg,.sf .ek svg,.snm .ek svg{width:100%;height:100%;display:block}'+
  '.sn-brand{display:flex;align-items:center;gap:8px;flex:none;margin-right:auto}'+
  '.sn-brand>svg{width:44px;height:44px;color:#CC3370;transition:color .4s}'+
  '.sn-brand .ek{height:38px;color:#CC3370;transition:color .4s}'+
  '.sn-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 20px;border-radius:999px;font-size:15px;font-weight:500;white-space:nowrap;flex:none;transition:background .25s,color .25s,opacity .3s}'+
  '.sn-boots{border:1.5px solid currentColor}.sn-boots:hover{background:rgba(204,51,112,.1)}'+
  '.sn-book{background:#CC3370;color:#fff!important}.sn-book:hover{background:#A3214F}'+
  '.sn-menu{display:flex;align-items:center;gap:10px;background:none;border:0;color:inherit;font:500 15px "DM Sans",system-ui,sans-serif;min-height:44px;cursor:pointer;padding:0 4px 0 8px}'+
  '.sn-menu i{display:grid;gap:5px;width:22px}.sn-menu i::before,.sn-menu i::after{content:"";height:2px;background:currentColor;border-radius:2px;transition:transform .35s}'+
  '.sn.open{background:transparent;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;color:#FBF7F4}'+
  '.sn.open .sn-brand>svg,.sn.open .sn-brand .ek{color:#E5639A}'+
  '.sn.open .sn-menu i::before{transform:translateY(3.5px) rotate(45deg)}.sn.open .sn-menu i::after{transform:translateY(-3.5px) rotate(-45deg)}'+
  '.sn.open .sn-btn{opacity:0;pointer-events:none}'+
  /* full-screen menu */
  '.snm{position:fixed;inset:0;z-index:79;background:#2A1222;color:#FBF7F4;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;touch-action:pan-y;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s;font-family:"DM Sans",system-ui,sans-serif}'+
  '.snm.open{opacity:1;visibility:visible;transition:opacity .45s}'+
  '.snm::after{content:"";position:fixed;right:-14vw;bottom:-16vh;width:70vmin;height:70vmin;border-radius:50%;background:radial-gradient(circle,rgba(204,51,112,.35),rgba(204,51,112,0) 70%);pointer-events:none}'+
  '.snm a{color:inherit;text-decoration:none}'+
  '.snm-in{position:relative;z-index:1;min-height:100%;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(30px,6vw,90px);align-items:center;padding:110px max(7vw,24px) 50px}'+
  '.snm-k{font:500 12px "DM Sans",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;opacity:.55;margin:0 0 14px}'+
  '.snm ol{list-style:none;margin:0;padding:0;counter-reset:j}'+
  '.snm ol a{display:flex;align-items:baseline;gap:16px;padding:5px 0;font:400 clamp(28px,3.6vw,48px)/1.12 "Playfair Display",Georgia,serif;transition:color .2s,transform .3s}'+
  '.snm ol a::before{counter-increment:j;content:"0" counter(j);font:500 13px "DM Sans",system-ui,sans-serif;letter-spacing:.08em;opacity:.5;min-width:22px}'+
  '.snm ol a:hover{color:#E5639A;transform:translateX(6px)}'+
  '.snm ol .ek{height:1.2em;vertical-align:-.3em}'+
  '.snm-side{border-left:1px solid rgba(251,247,244,.14);padding-left:clamp(24px,4vw,56px)}'+
  '.snm-side h2{font:italic 400 clamp(30px,3.4vw,44px)/1.1 "Playfair Display",Georgia,serif;margin:0 0 20px;color:#FBF7F4}'+
  '.snm-side h2 em{color:#E5639A}'+
  '.snm-acts{display:flex;flex-direction:column;gap:12px;max-width:320px}'+
  '.snm-acts a{display:flex;align-items:center;justify-content:center;min-height:54px;border-radius:999px;font-size:17px;font-weight:500}'+
  '.snm-acts .a1{background:#CC3370;color:#fff}.snm-acts .a1:hover{background:#E5639A}'+
  '.snm-acts .a2{border:1.5px solid rgba(251,247,244,.6)}.snm-acts .a2:hover{background:rgba(251,247,244,.08)}'+
  '.snm-acts a[aria-current]{box-shadow:0 0 0 3px #E5639A}'+
  '.snm-home{display:inline-block;margin-top:18px;font-size:15px;opacity:.7}'+
  '.snm-soc{margin-top:34px}'+
  '.soc{--s:48px;--g:12px;display:flex;gap:var(--g)}'+
  '.soc a{flex:none;box-sizing:border-box;width:var(--s);height:var(--s);aspect-ratio:1/1;border-radius:50%;display:grid;place-items:center;border:1.5px solid currentColor;transition:background .25s,color .25s,border-color .25s,transform .3s cubic-bezier(.3,1.8,.5,1)}'+
  '.soc a:hover{background:#CC3370;border-color:#CC3370;color:#fff;transform:translateY(-3px)}'+
  '.soc svg{width:22px;height:22px;flex:none}'+
  '@media(max-width:480px){.soc{--s:44px;--g:10px}.soc svg{width:20px;height:20px}}'+
  '.sf-soc{margin-top:clamp(44px,6vw,72px);display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}'+
  '.sf-soc p{margin:0;font-size:16px;opacity:.85}'+
  '@keyframes sfb{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}'+
  '.sf-soc .soc a{animation:sfb 2.6s ease-in-out infinite}.sf-soc .soc a:nth-child(2){animation-delay:.15s}.sf-soc .soc a:nth-child(3){animation-delay:.3s}.sf-soc .soc a:nth-child(4){animation-delay:.45s}.sf-soc .soc a:nth-child(5){animation-delay:.6s}.sf-soc .soc a:hover{animation-play-state:paused}'+
  '@media(prefers-reduced-motion:reduce){.sf-soc .soc a{animation:none}}'+
  '.sf-soc+.sf-c{margin-top:clamp(36px,5vw,56px)}'+
  'body.sn-lock{overflow:hidden}'+
  '@media(max-width:860px){.snm-in{grid-template-columns:minmax(0,1fr);align-items:start;gap:30px;padding-top:96px}.snm-side{border-left:0;padding-left:0;border-top:1px solid rgba(251,247,244,.14);padding-top:26px}.snm ol a{font-size:clamp(26px,7vw,36px);padding:3px 0}.snm-acts{max-width:none}}'+
  '@media(max-width:860px){.snm-in{gap:14px;padding-top:max(78px,10vh);padding-bottom:calc(24px + env(safe-area-inset-bottom))}.snm-k{margin-bottom:8px}.snm ol a{font-size:clamp(20px,min(6vw,3.3vh),32px);line-height:1.18;padding:1px 0}.snm-side{padding-top:16px}.snm-side h2{font-size:clamp(22px,min(6vw,3.4vh),30px);margin-bottom:12px}.snm-acts{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:dense;gap:8px}.snm-acts [data-community]{grid-column:1/-1}.sn.open{background:#2A1222!important}.snm-acts a{min-height:44px;font-size:15px;padding:0 10px;text-align:center}.snm-acts .a1{grid-column:1/-1}.snm-soc{margin-top:16px;padding-right:76px}.snm-soc .snm-k{display:none}.snm .soc a{width:42px;height:42px}.snm .soc svg{width:19px;height:19px}}'+
  '@media(max-width:860px) and (max-height:700px){.snm-side h2{display:none}.snm-side{padding-top:14px}}'+
  '@media(max-width:700px){.sn-boots{display:none}}'+
  '@media(max-width:480px){.sn-book{display:none}.sn-brand>svg{width:38px;height:38px}.sn-brand .ek{height:32px}}'+
  /* footer */
  '.sf{background:#2A1222;color:#FBF7F4;font-family:"DM Sans",system-ui,sans-serif;padding:clamp(56px,8vw,96px) max(7vw,24px) 34px}'+
  '.sf a{color:inherit;text-decoration:none}'+
  '.sf-g{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:clamp(30px,5vw,70px)}'+
  '.sf-brand{display:inline-flex;align-items:center;gap:10px;color:#E5639A}.sf-brand>svg{width:52px;height:52px}.sf-brand .ek{height:46px}'+
  '.sf-tag{margin:16px 0 0;max-width:32em;line-height:1.7;opacity:.85;font-size:15px}'+
  '.sf h3{font:500 12px "DM Sans",system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;opacity:.55;margin:6px 0 14px;color:inherit}'+
  '.sf ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}'+
  '.sf ol a{font-size:15px;opacity:.85}.sf ol a:hover{opacity:1;color:#E5639A}'+
  '.sf .ek{height:1.5em;vertical-align:-.45em}'+
  '.sf-acts{display:grid;gap:10px;max-width:240px}'+
  '.sf-acts a{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:999px;font-size:15px;font-weight:500}'+
  '.sf-acts .a1{background:#CC3370;color:#fff}.sf-acts .a1:hover{background:#E5639A}'+
  '.sf-acts .a2{border:1.5px solid rgba(251,247,244,.55)}.sf-acts .a2:hover{background:rgba(251,247,244,.08)}'+
  '.sf-acts .a3{background:#FBF7F4;color:#2A1222}.sf-acts .a3:hover{background:#F8E6EE}'+
  '.sf-c{margin-top:clamp(40px,6vw,70px);padding-top:22px;border-top:1px solid rgba(251,247,244,.14);display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:14px;opacity:.7}'+
  '@media(max-width:860px){.sf-g{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.sf-g>div:first-child{grid-column:1/-1}}'+
  '@media(max-width:480px){.sf-g{grid-template-columns:minmax(0,1fr)}}';
  /* pink news bar */
  css+='.snb{position:fixed;top:0;left:0;right:0;z-index:78;height:38px;display:flex;align-items:center;justify-content:center;padding:0 12px;background:#CC3370;color:#fff;font:500 14px/1 "DM Sans",system-ui,sans-serif;text-decoration:none;white-space:nowrap;overflow:hidden}'+
    '.snb:hover{background:#A3214F}.snb b{font-weight:700}.snb .sep{opacity:.6}.snb s{opacity:.7}.snb .cta{text-decoration:underline;text-underline-offset:3px}'+
    '.snb-tr{display:flex;flex:none;width:max-content}.snb-t{flex:none;min-width:max-content;display:inline-flex;align-items:center;gap:0 .3em;white-space:pre}'+
    '.snb .dot{width:8px;height:8px;border-radius:50%;background:#fff;flex:none;margin-right:6px;animation:snbP 1.6s ease-in-out infinite}@keyframes snbP{50%{opacity:.3}}'+
    '.snb.run{justify-content:flex-start}.snb.run .snb-t{padding-right:56px}'+
    '.snb.run .snb-tr{animation:snbM var(--snb-s,20s) linear infinite}@keyframes snbM{to{transform:translateX(calc(-1 * var(--snb-w)))}}'+
    '.snb.run:hover .snb-tr,.snb.run:focus .snb-tr{animation-play-state:paused}'+
    '.snb.wrap .snb-t{white-space:normal;line-height:1.2;font-size:12px}'+
    '@media(max-width:720px){.snb{font-size:13px}}'+
    '@media(prefers-reduced-motion:reduce){.snb .dot{animation:none}}'+
    'html{scroll-padding-top:110px}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  var journey=J.map(function(j){return '<li><a href="'+href(j[0])+'"'+go+'><span>'+j[1]+'</span></a></li>'}).join('');

  /* ---- header + menu ---- */
  var slot=document.querySelector('[data-site-nav]');
  if(slot){
    var h=document.createElement('header');h.className='sn';h.id='siteNav';
    h.innerHTML='<a class="sn-brand" href="'+(HOME?'#top':'index.html')+'"'+go+' aria-label="Erika Life, home"><svg aria-hidden="true"><use href="#bloom"/></svg><span class="ek" aria-hidden="true"><svg><use href="#wm"/></svg></span></a>'+
      '<a class="sn-btn sn-boots" href="boots.html"'+cur('boots.html')+'>Get your boots</a>'+
      '<a class="sn-btn sn-book" href="booking.html"'+cur('booking.html')+'>Book your bounce</a>'+
      '<button class="sn-menu" id="snMenu" type="button" aria-expanded="false" aria-controls="snMenuPanel"><i aria-hidden="true"></i><span>Menu</span></button>';
    var m=document.createElement('div');m.className='snm';m.id='snMenuPanel';m.setAttribute('role','dialog');m.setAttribute('aria-label','Menu');m.setAttribute('data-lenis-prevent','');
    m.innerHTML='<div class="snm-in">'+
      '<nav aria-label="The journey"><p class="snm-k">The journey</p><ol>'+journey+'</ol></nav>'+
      '<div class="snm-side"><h2>Ready to <em>bounce?</em></h2>'+
        '<div class="snm-acts"><a class="a1" href="booking.html"'+cur('booking.html')+'>Book your bounce</a><a class="a2" href="boots.html"'+cur('boots.html')+'>Get your boots</a><a class="a2" data-community href="#" target="_blank" rel="noopener">Join Erika community</a><a class="a2" data-quick-pay href="#pay">Quick pay</a><a class="a2" href="partners.html"'+cur('partners.html')+'>Partner with Erika</a></div>'+
        (HOME?'':'<a class="snm-home" href="index.html">← Back to home</a>')+
        '<div class="snm-soc"><p class="snm-k">Follow Erika</p><div class="soc">'+SOC+'</div></div>'+
      '</div></div>';
    slot.replaceWith(h);h.after(m);
    var B=h.querySelector('#snMenu');
    var set=function(o){if(m.classList.contains('open')===o)return;m.classList.toggle('open',o);h.classList.toggle('open',o);document.body.classList.toggle('sn-lock',o);B.setAttribute('aria-expanded',o);B.querySelector('span').textContent=o?'Close':'Menu';
      try{window.dispatchEvent(new CustomEvent('sitenav',{detail:{open:o}}))}catch(e){}
      if(o&&window.gsap&&!matchMedia('(prefers-reduced-motion: reduce)').matches)gsap.fromTo(m.querySelectorAll('ol li,.snm-side>*'),{y:-40,opacity:0},{y:0,opacity:1,duration:.7,ease:'back.out(1.8)',stagger:.04,overwrite:true})};
    window.SiteNav={open:function(){set(true)},close:function(){set(false)}};
    B.addEventListener('click',function(){set(!m.classList.contains('open'))});
    m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open')){set(false);B.focus()}});
  }

  /* ---- news bar: next bounce experience (from js/erika-config.js) ----
     Full text always. When it does not fit (small screens), it scrolls slowly so people can read all of it. */
  function fitBar(bar){
    var tr=bar.querySelector('.snb-tr');if(!tr)return;
    var one=tr.querySelector('.snb-t');tr.querySelectorAll('.snb-t.copy').forEach(function(n){n.remove()});
    bar.classList.remove('run');
    var room=bar.clientWidth-24;
    if(one.scrollWidth>room&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      var c=one.cloneNode(true);c.classList.add('copy');c.setAttribute('aria-hidden','true');tr.appendChild(c);
      var w=one.getBoundingClientRect().width;
      tr.style.setProperty('--snb-w',w+'px');tr.style.setProperty('--snb-s',Math.max(10,w/45)+'s');
      bar.classList.add('run');
    }else if(one.scrollWidth>room)bar.classList.add('wrap');
  }
  /* the bar's space is reserved right away, before the page's scroll animations measure the page */
  function makeBar(){var b=document.querySelector('.snb');if(b)return b;b=document.createElement('a');b.className='snb';b.href='booking.html';
    (document.body||document.documentElement).prepend(b);document.documentElement.style.setProperty('--snb','38px');if(document.body)document.body.style.paddingTop='38px';return b}
  if(slot!==null&&document.body)makeBar();
  function renderBar(){
    if(!document.querySelector('.sn'))return;
    var E=(window.ERIKA_EVENTS||[]).filter(function(e){return e.endUTC>Date.now()}),e=E[0];
    var bar=document.querySelector('.snb');
    if(!bar)bar=makeBar();
    var t=function(x){return String(x).replace(/[&<>]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})};
    var sep=' <span class="sep">·</span> ',txt;
    if(e){
      bar.href=e.page||('booking.html#'+e.id);bar.removeAttribute('target');
      var more=E.length>1?sep+(E.length-1)+' more in the calendar':'';
      txt='Next bounce experience'+sep+'<b>'+t(e.dayLabel.replace(/ \d{4}$/,''))+', '+t(e.startLabel)+'</b>'+sep+t(e.place)+(e.audience?sep+t(e.audience):'')+(e.price?sep+(e.was?'<s>'+e.was+'</s> ':'')+e.price+' EGP':'')+more+sep+'<span class="cta">Save your spot</span>';
    }else if(window.ERIKA_EARLY){
      var eb=window.ERIKA_EARLY;bar.href=eb.page||'booking.html#early';bar.removeAttribute('target');
      txt=t(eb.title)+sep+'<b>'+t(eb.place)+'</b>'+sep+t(eb.whenShort||eb.when)+sep+(eb.was?'<s>'+eb.was+'</s> ':'')+eb.price+' EGP'+sep+'Only '+(eb.spots||11)+' spots'+sep+'<span class="cta">Save your early bird spot</span>';
    }else{
      bar.href=window.erikaCommunityLink?window.erikaCommunityLink():'#';bar.target='_blank';bar.rel='noopener';
      txt='New places, new people, new bounce experiences'+sep+'<span class="cta">Join our community to follow our bouncing steps</span>';
    }
    bar.innerHTML='<span class="snb-tr"><span class="snb-t"><span class="dot" aria-hidden="true"></span>'+txt+'</span></span>';
    fitBar(bar);
    if(e&&window.erikaCounts&&window.erikaSpotsLeft)window.erikaCounts().then(function(j){if(j&&!window.erikaSpotsLeft(e,j)){bar.querySelectorAll('.cta').forEach(function(c){c.textContent='Completed, ask about the next one'});fitBar(bar)}});
  }
  window.erikaNewsBar=renderBar;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',renderBar);else setTimeout(renderBar,0);
  addEventListener('load',function(){renderBar();if(window.ScrollTrigger)ScrollTrigger.refresh()});
  var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){var b=document.querySelector('.snb');if(b)fitBar(b)},200)});

  /* join community: any link with data-community, plus the footer and menu buttons */
  document.addEventListener('click',function(ev){var a=ev.target.closest('[data-community]');if(a&&window.erikaCommunityLink){a.href=window.erikaCommunityLink();a.target='_blank';a.rel='noopener'}},true);

  /* ---- footer ---- */
  function renderFooter(){
  var fslot=document.querySelector('[data-site-footer]');
  if(fslot){
    var f=document.createElement('footer');f.className='sf';
    f.innerHTML='<div class="sf-g">'+
      '<div><a class="sf-brand" href="'+(HOME?'#top':'index.html')+'"'+go+' aria-label="Erika Life, home"><svg aria-hidden="true"><use href="#bloom"/></svg><span class="ek" aria-hidden="true" style="height:46px"><svg><use href="#wm"/></svg></span></a>'+
        '<p class="sf-tag">'+WM+' Life | Bounce Experiences | Bounce experience classes with boots. New places, new people, new experiences.<br>From Hungary to Egypt, from Egypt to worldwide.<br>Where joy meets power. Where souls go back to nature.</p></div>'+
      '<nav aria-label="Footer journey"><h3>The journey</h3><ol>'+journey+'</ol></nav>'+
      '<div><h3>Ready to bounce?</h3><div class="sf-acts"><a class="a1" href="booking.html">Book your bounce</a><a class="a2" href="boots.html">Get your boots</a><a class="a3" data-community href="#" target="_blank" rel="noopener">Join Erika community</a><a class="a2" data-quick-pay href="#pay">Quick pay</a><a class="a2" href="partners.html"'+cur('partners.html')+'>Partner with Erika</a></div>'+
        '</div>'+
      '</div>'+
      '<div class="sf-soc"><p>Follow our bouncing steps</p><div class="soc">'+SOC+'</div></div>'+
      '<div class="sf-c"><span>© 2026 '+WM+' Life</span><span>Bounce experiences in Egypt</span></div>';
    fslot.replaceWith(f);
  }
  }
  if(document.querySelector('[data-site-footer]'))renderFooter();else document.addEventListener('DOMContentLoaded',renderFooter);

  /* brand symbols: borrow from the home page if this page doesn't carry them */
  if(!document.getElementById('bloom')||!document.getElementById('wm')){
    fetch('index.html').then(function(r){return r.text()}).then(function(t){
      var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width','0');s.setAttribute('height','0');s.setAttribute('aria-hidden','true');s.style.position='absolute';
      var out='';['bloom','wm'].forEach(function(id){if(!document.getElementById(id)){var mm=t.match(new RegExp('<symbol id="'+id+'"[\\s\\S]*?<\\/symbol>'));if(mm)out+=mm[0]}});
      s.innerHTML=out;document.body.appendChild(s);
    }).catch(function(){});
  }
})();

/* visitor source, analytics, settings and chat on every public page */
(function(){
  if(/admin/.test(location.pathname))return;
  /* where this visitor came from (kept for this visit, sent with chat requests) */
  try{if(!sessionStorage.getItem('erikaSrc')){var q=new URLSearchParams(location.search),r=document.referrer,src='Direct';
    if(q.get('utm_source'))src=q.get('utm_source')+(q.get('utm_medium')?' / '+q.get('utm_medium'):'')+(q.get('utm_campaign')?' / '+q.get('utm_campaign'):'');
    else if(q.get('fbclid'))src='Facebook / Instagram';
    else if(r&&r.indexOf(location.host)<0){try{src=new URL(r).hostname.replace(/^www\./,'')}catch(e){src=r}}
    sessionStorage.setItem('erikaSrc',src)}}catch(e){}
  /* Google Analytics 4 (Erika's account) */
  var GA=window.ERIKA_GA||'G-79N4N8M1ZV';
  if(/^G-[A-Z0-9]{6,}$/.test(GA)){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA);
    var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(g)}
  function add(src){var s=document.createElement('script');s.src=src;s.defer=true;document.head.appendChild(s)}
  if(window.ERIKA_API===undefined)add('js/erika-config.js?v=6');
  add('js/erika-chat.js?v=7');
})();

/* ---- Quick pay: full-screen InstaPay QR for paying on the spot (footer/menu "Quick pay", or erikalife.com/#pay) ---- */
(function(){
  var css='.qp{position:fixed;inset:0;z-index:300;background:#2A1222;color:#FBF7F4;display:none;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;font-family:"DM Sans",system-ui,sans-serif}'+
  '.qp.on{display:block}.qp-in{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:28px 20px 34px;gap:14px}'+
  '.qp-k{margin:0;font-size:15px;color:#F4B6CF}.qp-amt{margin:0;font:400 clamp(48px,14vw,76px)/1 "Playfair Display",Georgia,serif}'+
  '.qp-to{margin:0;font-size:15px;opacity:.85}.qp-to b{font-weight:500;opacity:1}'+
  '.qp-qr{background:#fff;border-radius:22px;padding:14px;width:min(78vw,52vh,380px)}.qp-qr img{display:block;width:100%;height:auto}'+
  '.qp ol{margin:4px 0 0;padding-left:20px;text-align:left;max-width:380px;font-size:15px;line-height:1.65;opacity:.9}'+
  '.qp-acts{display:grid;gap:10px;width:100%;max-width:380px;margin-top:6px}'+
  '.qp-acts a,.qp-acts button{display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:999px;font:500 16px "DM Sans",system-ui,sans-serif;cursor:pointer;text-decoration:none}'+
  '.qp-pay{background:#CC3370;color:#fff;border:0}.qp-wa{background:none;color:#FBF7F4;border:1.5px solid rgba(251,247,244,.55)}'+
  '.qp-x{position:fixed;top:14px;right:14px;width:46px;height:46px;border-radius:50%;border:1.5px solid rgba(251,247,244,.5);background:#2A1222;color:#FBF7F4;font:400 26px/1 system-ui;cursor:pointer}'+
  '@media (min-width:820px) and (hover:hover) and (pointer:fine){.qp-pay{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var box,lock=null;
  function amount(){var a=+window.ERIKA_QUICK_PAY_AMOUNT;if(a)return a;var E=(window.ERIKA_EVENTS||[]).filter(function(e){return !e.endUTC||e.endUTC>Date.now()});return (E[0]&&E[0].price)||500}
  function build(){
    box=document.createElement('div');box.className='qp';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Quick pay with InstaPay');box.setAttribute('data-lenis-prevent','');
    box.innerHTML='<button class="qp-x" type="button" aria-label="Close">&times;</button><div class="qp-in">'+
      '<p class="qp-k">Quick pay with InstaPay</p><p class="qp-amt"><span data-qp-amt></span> EGP</p>'+
      '<p class="qp-to">to <b data-qp-name></b></p>'+
      '<div class="qp-qr"><img src="img/instapay-qr.png" alt="InstaPay QR code for erika.szenes.katalin@instapay" width="380" height="406"></div>'+
      '<ol><li>Scan with your phone camera or the InstaPay app.</li><li>Check the receiver is <b data-qp-name></b>, enter <b><span data-qp-amt></span> EGP</b> and confirm.</li><li>Show Erika your success screen.</li></ol>'+
      '<div class="qp-acts"><a class="qp-pay" target="_blank" rel="noopener">Pay with InstaPay on this phone</a><button class="qp-wa" type="button">Send my screenshot on WhatsApp</button></div></div>';
    document.body.appendChild(box);
    box.querySelector('.qp-x').addEventListener('click',close);
    box.querySelector('.qp-wa').addEventListener('click',function(){
      var n=String(window.ERIKA_PAY_WHATSAPP||window.ERIKA_WHATSAPP||'').replace(/\D/g,'');
      var m='QUICK PAY\nHi Erika! I just paid '+amount()+' EGP by InstaPay to '+(window.ERIKA_INSTAPAY_NAME||'Erika')+' (screenshot attached).\nName: ';
      var u='https://api.whatsapp.com/send?phone='+n+'&text='+encodeURIComponent(m);var w=window.open(u,'_blank','noopener');if(!w)location.href=u});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('on'))close()});
  }
  function open(){
    if(!box)build();
    var a=amount(),nm=window.ERIKA_INSTAPAY_NAME||'Erika',link=window.ERIKA_INSTAPAY_LINK||'';
    box.querySelectorAll('[data-qp-amt]').forEach(function(x){x.textContent=a});
    box.querySelectorAll('[data-qp-name]').forEach(function(x){x.textContent=nm});
    var pb=box.querySelector('.qp-pay');if(link){pb.href=link;pb.style.display=''}else pb.style.display='none';
    if(window.SiteNav)window.SiteNav.close();
    box.classList.add('on');document.documentElement.style.overflow='hidden';box.querySelector('.qp-x').focus();
    try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(function(l){lock=l}).catch(function(){})}catch(e){}
    if(window.gtag)try{gtag('event','quick_pay_open',{value:a,currency:'EGP'})}catch(e){}
  }
  function close(){box.classList.remove('on');document.documentElement.style.overflow='';if(lock){try{lock.release()}catch(e){}lock=null}
    if(location.hash==='#pay')try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
  window.erikaQuickPay=open;
  document.addEventListener('click',function(e){var a=e.target.closest('[data-quick-pay]');if(!a)return;e.preventDefault();e.stopPropagation();open()},true);
  function fromHash(){if(location.hash==='#pay')open()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fromHash);else fromHash();
  addEventListener('hashchange',fromHash);
})();
