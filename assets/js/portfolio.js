{
const root=document.documentElement,$$=(s,e=document)=>[...e.querySelectorAll(s)],$=s=>document.querySelector(s);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,en=root.lang==='en';

/* Navegação some ao descer e volta ao subir */
const nav=$('.nav');let last=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)<6)return;nav.classList.toggle('hide',y>last&&y>240);last=y},{passive:true});

/* Entrada ao rolar, linha do tempo e ilustrações */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in');if(t.matches('.job'))t.querySelector('svg').classList.add('draw');if(t.matches('.nums'))$$('dd',t).forEach(count)}),{rootMargin:'0px 0px -8% 0px'});
$$('.job svg path').forEach(p=>p.setAttribute('pathLength','1'));
$$('.rv,.road ol').forEach(e=>io.observe(e));
function count(d){
  if(calm)return;const txt=d.textContent,n=+txt.replace(/\D/g,''),suf=txt.replace(/[\d.,]/g,''),t0=performance.now(),loc=en?'en-US':'pt-BR';
  (function f(t){const k=Math.min(1,Math.max(0,(t-t0)/1200)),v=Math.round(n*(1-Math.pow(1-k,4)));d.textContent=k<1?v.toLocaleString(loc)+suf:txt;if(k<1)requestAnimationFrame(f)})(t0);
}

/* Menu de seções e voltar ao topo */
const toc=$('.toc');
if(toc){const links=$$('a',toc),dock=$('.atalhos'),btn=$('#secBtn'),nome=btn.querySelector('span'),ch=$('.ch');
  const abre=o=>{toc.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)};
  const sh=()=>{const on=scrollY>ch.offsetHeight*.6;toc.classList.toggle('show',on);dock.classList.toggle('show',on);if(!on)abre(false)};
  addEventListener('scroll',sh,{passive:true});sh();
  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on){a.setAttribute('aria-current','true');nome.textContent=a.textContent}else a.removeAttribute('aria-current')})}),{rootMargin:'-45% 0px -54% 0px'});
  links.forEach(a=>{const s=$(a.hash);if(s)so.observe(s);a.addEventListener('click',()=>abre(false))});
  const ap=$('.fone,.palm .device');if(ap)new IntersectionObserver(es=>es.forEach(e=>{dock.classList.toggle('demo',e.isIntersecting);if(e.isIntersecting)abre(false)}),{threshold:.4}).observe(ap);
  btn.addEventListener('click',()=>{const o=!toc.classList.contains('open');abre(o);if(o)(toc.querySelector('.on')||links[0]).scrollIntoView({block:'nearest'})});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&toc.classList.contains('open')){abre(false);btn.focus()}});
  document.addEventListener('pointerdown',e=>{if(!toc.contains(e.target)&&!dock.contains(e.target))abre(false)});
}

/* Vídeos das PoCs */
$$('.vids figure').forEach(f=>{const v=f.querySelector('video'),b=f.querySelector('button');
  b.addEventListener('click',()=>{if(v.paused){$$('.vids video').forEach(o=>o!==v&&o.pause());v.play().catch(()=>{})}else v.pause()});
  const s=()=>{f.classList.toggle('on',!v.paused);b.setAttribute('aria-pressed',!v.paused)};['play','pause','ended'].forEach(x=>v.addEventListener(x,s))});

/* Carrossel dos vídeos: barra, setas, teclado e arraste no toque */
$$('.carrossel').forEach(k=>{const t=k.querySelector('.vids'),bs=$$('.setas button',k);
  const passo=()=>{const f=t.children;return f[1].offsetLeft-f[0].offsetLeft};
  const up=()=>{bs[0].disabled=t.scrollLeft<4;bs[1].disabled=t.scrollLeft>t.scrollWidth-t.clientWidth-4};
  bs.forEach(b=>b.addEventListener('click',()=>t.scrollBy({left:passo()*b.dataset.d,behavior:calm?'auto':'smooth'})));
  t.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()});

/* Mídia pesada só depois que a página carregou */
const pronta=f=>document.readyState==='complete'?f():addEventListener('load',()=>setTimeout(f,60),{once:true});
/* Capas dos vídeos: carregam pouco antes de aparecer */
const capa=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on){(v.matches('video')?[v]:$$('video',v)).forEach(o=>o.poster=o.dataset.poster);capa.unobserve(v)}}),{rootMargin:'900px 400px'});
$$('video[data-poster]').forEach(v=>capa.observe(v.closest('.vids')||v));

/* Animações: tocam quando aparecem na tela; a pessoa pode pausar e ligar o som */
const vo=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on&&!v.stop)v.play().catch(()=>{});else if(!on){v.pause();if(!v.muted){v.muted=true;v.dispatchEvent(new Event('mudo'))}}}),{threshold:.3});
/* Showreel e vídeos das PoCs: param quando saem da tela e não voltam sozinhos */
const fora=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(!on&&!v.paused&&v.visto&&document.pictureInPictureElement!==v)v.pause();v.visto=on}),{threshold:.15});
$$('.reel video,.vids video').forEach(v=>fora.observe(v));
document.addEventListener('visibilitychange',()=>{if(document.hidden)$$('video').forEach(v=>{if(!v.muted)v.pause()})});
$$('.loop').forEach(f=>{const v=f.querySelector('video'),p=f.querySelector('.pp'),s=f.querySelector('.som');v.stop=calm;
  const set=(b,on)=>{b.classList.toggle('on',on);b.setAttribute('aria-label',on?b.dataset.on:b.dataset.off)};
  const up=()=>set(p,!v.paused);v.addEventListener('play',up);v.addEventListener('pause',up);
  p.addEventListener('click',()=>{v.stop=!v.paused;v.paused?v.play().catch(()=>{}):v.pause()});
  if(s)s.addEventListener('click',()=>{v.muted=!v.muted;set(s,!v.muted);if(v.paused){v.stop=false;v.play().catch(()=>{})}});
  if(s)v.addEventListener('mudo',()=>set(s,false));
  pronta(()=>vo.observe(v))});

/* Terminal do topo: imagem animada com transparência; pausar troca pela versão parada */
const ha=$('#heroAnim');
if(ha){const b=$('#heroPP'),anim=innerWidth*devicePixelRatio<1300&&innerWidth<721?ha.dataset.animP:ha.dataset.anim;let vez=0;
  const poe=on=>{const n=++vez,u=on?anim:ha.dataset.parado;b.classList.toggle('on',on);b.setAttribute('aria-label',on?b.dataset.on:b.dataset.off);
    const i=new Image;i.src=u;i.decode().catch(()=>{}).then(()=>{if(n===vez)ha.src=u})};
  b.addEventListener('click',()=>poe(!b.classList.contains('on')));if(calm)poe(false);else pronta(()=>poe(true))}

/* Showreel: o play da capa e o botão "Assistir resumo" do topo */
const reel=$('.reel');
if(reel){const v=reel.querySelector('video'),go=()=>{$$('.loop video').forEach(o=>o.muted=true);$$('.som').forEach(b=>{b.classList.remove('on');b.setAttribute('aria-label',b.dataset.off)});v.controls=true;reel.classList.add('on');v.play().catch(()=>{});v.focus({preventScroll:true})};
  reel.querySelector('button').addEventListener('click',go);$$('a[href="#resumo"]').forEach(a=>a.addEventListener('click',go));
  v.addEventListener('ended',()=>{v.controls=false;reel.classList.remove('on');v.load()})}

/* Demo do split: o celular vive num iframe; etapas, botões e status ficam na página */
const fr=$('#splitDemo');
if(fr){const ok=$('#sCta'),re=$('#sReset'),st=$('#sMsg'),li=$$('#sSteps li');let back=false;
  const send=c=>fr.contentWindow.postMessage({splitCmd:c},'*');
  addEventListener('message',e=>{if(e.source!==fr.contentWindow||!e.data||!e.data.split)return;const d=e.data;
    li.forEach((l,i)=>{l.classList.toggle('done',i<d.cur);l.classList.toggle('on',i===d.cur||(d.cur===3&&i===2))});
    st.textContent=d.msg;ok.textContent=d.cta;ok.disabled=d.off;re.disabled=false;if(back)setTimeout(()=>{back=false;(ok.disabled?re:ok).focus({preventScroll:true})},30)});
  ok.addEventListener('click',()=>{back=true;send('cta')});re.addEventListener('click',()=>{back=true;send('reset')});
  fr.addEventListener('load',()=>send('ping'));send('ping');
  /* cabe na altura da tela e deixa respiro nas laterais para rolar a página */
  const palco=$('.palco'),regua=document.createElement('div');regua.style.cssText='position:fixed;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none';document.body.append(regua);
  const mede=()=>{const pq=innerWidth<=600,w=pq?370:410,h=w*2,H=regua.offsetHeight,folga=Math.min(120,H*.14);palco.style.setProperty('--k',Math.min(1,(H-folga)/h,(palco.clientWidth-(pq?32:0))/w).toFixed(4))};
  mede();addEventListener('resize',mede);
  /* depois do toque o celular rola por dentro; ao sair dele, a rolagem volta para a página */
  document.addEventListener('pointerdown',()=>send('solta'));
  new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)send('solta')}),{threshold:.5}).observe($('.fone'))}
}

/* Estatísticas (Google Analytics 4)
   - só mede no endereço público, nunca na prévia ou no computador local
   - sem cookies no Reino Unido, Espaço Econômico Europeu e Suíça; sem anúncios em lugar nenhum
   - respeita a recusa feita no rodapé e o sinal de privacidade do navegador (GPC) */
{const GA='G-H9TLDD67L6',K='sem-estatisticas',cx=document.querySelector('#conta');
  let fora=false;try{fora=localStorage.getItem(K)==='1'}catch{}
  const gpc=navigator.globalPrivacyControl===true,publico=location.hostname==='isasilveira-pd.github.io';
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  let ligado=false;
  const liga=()=>{if(ligado||!publico||gpc||fora)return;ligado=true;
    const neg={analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
    gtag('consent','default',{...neg,region:['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']});
    gtag('consent','default',{...neg,analytics_storage:'granted'});
    gtag('js',new Date);gtag('config',GA,{allow_google_signals:false,allow_ad_personalization_signals:false});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.append(s)};
  const conta=(nome,p={})=>{if(ligado&&!fora)gtag('event',nome,p)},uma=new Set,vez=n=>{if(!uma.has(n)){uma.add(n);conta(n)}};
  if(document.readyState==='complete')setTimeout(liga,600);else addEventListener('load',()=>setTimeout(liga,600),{once:true});
  document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';
    if(h.includes('linkedin.com'))conta('clique_linkedin');else if(h.startsWith('mailto:'))conta('clique_email');else if(a.closest('.tools'))conta('troca_idioma')},true);
  const sr=document.querySelector('.reel video');if(sr)sr.addEventListener('play',()=>vez('showreel_play'));
  if(document.querySelector('#auto')){const d=document.querySelector('#demo');if(d)['pointerdown','keydown'].forEach(t=>d.addEventListener(t,e=>{if(e.type!=='keydown'||e.key!=='Tab')vez('demo_palm')}))}
  addEventListener('message',e=>{if(e.data&&e.data.split&&e.data.cur>0)vez('demo_split')});
  if(cx){const tx=cx.querySelector('span'),b=cx.querySelector('button'),t0=tx.textContent,b0=b.textContent;
    const mostra=()=>{if(gpc){tx.textContent=cx.dataset.off;b.hidden=true;return}tx.textContent=fora?cx.dataset.off:t0;b.textContent=fora?cx.dataset.volta:b0;window['ga-disable-'+GA]=fora};
    b.addEventListener('click',()=>{fora=!fora;try{fora?localStorage.setItem(K,'1'):localStorage.removeItem(K)}catch{}
      if(fora)document.cookie.split(';').map(c=>c.split('=')[0].trim()).filter(n=>/^_ga/.test(n)).forEach(n=>['',';domain='+location.hostname,';domain=.'+location.hostname].forEach(d=>document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d));
      mostra();if(!fora)liga()});mostra()}}
