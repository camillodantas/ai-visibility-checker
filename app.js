import {dashboardStats,recordCheck} from './saas-core.js';
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const store={
 get(k,d){try{return JSON.parse(localStorage.getItem('aivc:'+k))??d}catch{return d}},
 set(k,v){try{localStorage.setItem('aivc:'+k,JSON.stringify(v))}catch{}},
 del(k){try{localStorage.removeItem('aivc:'+k)}catch{}}};
export const user=()=>store.get('user',null);
export const projects=()=>store.get('projects',[]);
export const history=()=>store.get('history',[]);
export function saveCheck(r){store.set('history',recordCheck(history(),r));
 const ps=projects().map(p=>{try{return p.host===new URL(r.url).hostname?{...p,lastScore:r.scores.overall,lastGrade:r.grade,lastCheck:new Date().toISOString()}:p}catch{return p}});
 store.set('projects',ps);}

export const lang=()=>location.pathname.startsWith('/pt-br')?'pt':location.pathname.startsWith('/en/')||location.pathname==='/en'?'en':store.get('lang',null)||((navigator.language||'en').toLowerCase().startsWith('pt')?'pt':'en');
const PT={'Check':'Checar','Evidence':'Provas','Assist':'IA','Track':'Sites','Improve':'Ajustar','More':'Mais','Overview':'Visão geral','My Sites':'Meus sites','Reports':'Relatórios','Monitoring':'Monitoramento','AI Checker':'Verificador IA','Compare':'Comparar','Rescue Pack':'Pacote de resgate','Benchmark':'Benchmark','Pricing':'Preços','API & Embed':'API e incorporação','Methodology':'Metodologia','Trust center':'Confiança','Settings':'Configurações','Sign in':'Entrar','Create free workspace':'Criar espaço grátis','Close':'Fechar','Workspace':'Espaço de trabalho','Analyze & fix':'Analisar e corrigir','Free beta':'Beta grátis','Site URL':'URL do site','Check now':'Verificar agora','Try an example':'Teste um exemplo','One tap, real check':'Um toque, verificação real','Recent checks':'Verificações recentes','On this device':'Neste aparelho','Plain-words explanation':'Explicação em palavras simples','Fix first':'Corrigir primeiro','Explain with AI':'Explicar com IA','Share result':'Compartilhar resultado','Check another site':'Verificar outro site','Readability':'Legibilidade','Crawler access':'Acesso dos robôs','Citation readiness':'Prontidão para citação','No checks yet':'Nenhuma verificação ainda','Check a site':'Verificar um site','Skip':'Pular','Continue':'Continuar','Start checking':'Começar a verificar','Paste a public site. Real check, separated scores, evidence, fix first.':'Cole um site público. Verificação real, notas separadas, evidência, corrigir primeiro.','Public https site.':'Site público https.','Real server-side check, no login.':'Verificação real no servidor, sem login.','Pre-filled from your last check — edit freely.':'Preenchido da última verificação — edite à vontade.','Explaining…':'Explicando…','Link copied ✓':'Link copiado ✓','Grade':'Nota','Confidence':'Confiança','Deterministic score above. AI (Groq) can explain it — it never changes the score.':'Nota determinística acima. A IA (Groq) pode explicar — nunca muda a nota.','Nothing failing in this check.':'Nada falhando nesta verificação.','TrustLens-style app by':'App estilo TrustLens por','Measures readiness and verifiability, never guaranteed citation.':'Mede prontidão e verificabilidade, nunca citação garantida.','Can AI read your site?':'A IA consegue ler seu site?','Scores separated, evidence shown':'Notas separadas, evidência mostrada','Fix first, then re-check':'Corrija primeiro, depois verifique de novo','Welcome':'Boas-vindas','AI Visibility Checker — home':'Verificador de Visibilidade IA — início','Language / Idioma':'Idioma','Skip to content':'Pular para o conteúdo','You\'re offline. History on this device still opens; new checks need a connection, and a cached result is never shown as current.':'Você está offline. O histórico deste aparelho abre; verificações novas precisam de conexão, e resultado em cache nunca aparece como atual.'};
export const t=x=>lang()==='pt'?(PT[x]||x):x;
const NAV=[['Workspace',[['dashboard.html','Overview'],['sites.html','My Sites'],['reports.html','Reports'],['monitoring.html','Monitoring']]],
['Analyze & fix',[['checker.html','AI Checker'],['eeat.html','E-E-A-T'],['compare.html','Compare'],['rescue.html','Rescue Pack']]]];
const UTIL=[['benchmark.html','Benchmark'],['pricing.html','Pricing'],['api-docs.html','API & Embed'],['methodology.html','Methodology'],['trust.html','Trust center'],['settings.html','Settings'],['login.html','Sign in']];
const TABS=[['checker.html','⌕','Check'],['methodology.html','◉','Evidence'],['rescue.html','✦','Assist'],['sites.html','▦','Track'],['eeat.html','↗','Improve']];
export const gradeClass=g=>g==='?'||g==null?'unknown':['A','B'].includes(g)?'good':g==='C'?'mid':'low';
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2600)}
function onboarding(){
 if(store.get('onboarded',null)==='ob-v1-2026-12-18'||new URLSearchParams(location.search).has('url'))return;
 const slides=[
  ['⌕','Can AI read your site?','Paste a public site. We check robots for AI crawlers, sitemap, HTML and structured data — real server-side evidence.'],
  ['◉','Scores separated, evidence shown','Readability, crawler access and citation readiness, each with confidence. AI explains in plain words — it never changes the score.'],
  ['✓','Fix first, then re-check','Every result ends with what to fix first. History stays on this device. No login needed to check.']];
 const el=document.createElement('div');el.id='onboard';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Welcome');
 el.innerHTML=`<button class="ob-skip" type="button">${t('Skip')}</button>
 <div class="ob-track">${slides.map(s=>`<section class="ob-slide"><div class="ob-art" aria-hidden="true">${s[0]}</div><h2>${t(s[1])}</h2><p>${s[2]}</p></section>`).join('')}</div>
 <div class="ob-dots" aria-hidden="true">${slides.map((_,i)=>`<span class="${i===0?'on':''}"></span>`).join('')}</div>
 <button class="ob-next" type="button">${t('Continue')}</button>`;
 document.body.appendChild(el);
 let i=0;const track=el.querySelector('.ob-track'),next=el.querySelector('.ob-next'),dots=[...el.querySelectorAll('.ob-dots span')];
 const show=n=>{i=Math.max(0,Math.min(slides.length-1,n));track.style.transform=`translateX(-${i*100}%)`;dots.forEach((d,j)=>d.classList.toggle('on',j===i));next.textContent=t(i===slides.length-1?'Start checking':'Continue')};
 const done=()=>{store.set('onboarded','ob-v1-2026-12-18');el.classList.add('hide');setTimeout(()=>el.remove(),320)};
 next.onclick=()=>i===slides.length-1?done():show(i+1);
 el.querySelector('.ob-skip').onclick=done;
 let x0=null;el.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
 el.addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>48)show(i+(dx<0?1:-1));x0=null},{passive:true});
}
export function shell(title,eyebrow,sub){
 const here=location.pathname.split('/').pop()||'index.html';const u=user();
 const moreOn=![...TABS.map(t=>t[0])].includes(here);
 document.body.insertAdjacentHTML('afterbegin',`<a class="skip" href="#page">${t('Skip to content')}</a><div class="app">
 <header class="bar">
  <button class="home-btn" id="home-btn" type="button" aria-label="${t('AI Visibility Checker — home')}">
   <span class="logo-mark"><img src="assets/favicon.svg" alt="" width="30" height="30" decoding="async"></span>
   <span class="brand"><span class="brand-name">AI Checker<small>Citation Rescue OS</small></span></span>
  </button>
  <span class="langsel" role="group" aria-label="Language / Idioma"><button type="button" data-lang="en" class="${lang()==='en'?'on':''}" aria-pressed="${lang()==='en'}">EN</button><button type="button" data-lang="pt" class="${lang()==='pt'?'on':''}" aria-pressed="${lang()==='pt'}">PT</button></span><span class="who">${u?`<span class="initial" aria-hidden="true">${esc((u.name||'U').trim()[0].toUpperCase())}</span>${esc(u.name)}`:t('Free beta')}</span>
 </header>
 <div id="offline-bar" hidden>You're offline. History on this device still opens; new checks need a connection, and a cached result is never shown as current.</div>
 <div class="page-head"><p class="eyebrow">${esc(t(eyebrow))}</p><h1>${esc(t(title))}</h1><p class="sub">${t(sub)}</p></div>
 <main id="page" tabindex="-1"></main>
 <footer>${t('TrustLens-style app by')} <a href="https://camillodantas.com" rel="noopener"><b>Camillo Dantas</b></a> <a href="https://www.linkedin.com/in/camillodantas" rel="noopener" aria-label="Camillo Dantas on LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="vertical-align:-3px"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg></a> · Citation Share™<br>${t('Measures readiness and verifiability, never guaranteed citation.')}<br>
 <a href="trust.html">${t('Trust center')}</a> · <a href="methodology.html">${t('Methodology')}</a> · <a href="https://trustlens.camillodantas.com/" rel="noopener">TrustLens</a></footer>
 </div>
 <nav class="bottom-nav" aria-label="App">
  ${TABS.map(([h,ic,l])=>`<a href="${h}" class="${h===here?'on':''}" ${h===here?'aria-current="page"':''}><span class="ic" aria-hidden="true">${ic}</span>${t(l)}</a>`).join('')}
  <button type="button" id="more-btn" class="${moreOn?'on':''}" aria-haspopup="dialog" aria-expanded="false"><span class="ic" aria-hidden="true">•••</span>${t('More')}</button>
 </nav>`);
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{store.set('lang',b.dataset.lang);location.href=b.dataset.lang==='pt'?'/pt-br/':'/en/'});document.documentElement.lang=lang()==='pt'?'pt-BR':'en';
 document.getElementById('home-btn').onclick=()=>{if(here==='checker.html')scrollTo({top:0,behavior:'smooth'});else location.href='checker.html'};
 document.getElementById('more-btn').onclick=()=>{document.getElementById('more-btn').setAttribute('aria-expanded','true');
  const back=document.createElement('div');back.id='sheet-backdrop';
  const sheet=document.createElement('div');sheet.id='more-sheet';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','More');
  sheet.innerHTML=`<div class="sheet-grab" aria-hidden="true"></div>
   ${NAV.map(([g,items])=>`<h3>${t(g)}</h3>`+items.map(([h,l])=>`<a class="sheet-opt" href="${h}" ${h===here?'aria-current="page"':''}>${l}</a>`).join('')).join('')}
   <h3>More</h3>${UTIL.map(([h,l])=>`<a class="sheet-opt" href="${h}" ${h===here?'aria-current="page"':''}>${t(l)}</a>`).join('')}
   <a class="sheet-opt" href="${u?'settings.html':'signup.html'}">${t(u?'Settings':'Create free workspace')}</a>
   <button class="sheet-opt ghost" type="button" id="sheet-close">${t('Close')}</button>`;
  document.body.append(back,sheet);
  const close=()=>{back.remove();sheet.remove();const mb=document.getElementById('more-btn');mb.setAttribute('aria-expanded','false');mb.focus()};
  back.onclick=close;sheet.querySelector('#sheet-close').onclick=close;
  addEventListener('keydown',function escKey(e){if(e.key==='Escape'){close();removeEventListener('keydown',escKey)}});
  sheet.querySelector('a,button').focus();};
 const off=document.getElementById('offline-bar');
 const syncOff=()=>off.hidden=navigator.onLine;syncOff();
 addEventListener('online',syncOff);addEventListener('offline',syncOff);
 addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))document.body.classList.add('kb-open')});
 addEventListener('focusout',()=>document.body.classList.remove('kb-open'));
 if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}),{once:true});
 if(here==='checker.html')onboarding();
 return document.getElementById('page');}
export async function apiCheck(url,opts={}){const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),30000);let r;try{r=await fetch('/api/check?url='+encodeURIComponent(url),{signal:ctrl.signal})}finally{clearTimeout(t)}
 const d=await r.json();if(!r.ok||d.error)throw new Error(d.error||'api');if(opts.save!==false)saveCheck(d);return d;}
export const metric=(v,l)=>`<div class="metric"><b>${v??'—'}</b><span>${l}</span></div>`;
export function historyRows(items){
 if(!items.length)return `<div class="empty"><div class="empty-ic" aria-hidden="true">☰</div><h3>No checks yet</h3><p>Run your first check — it will appear here, saved only on this device.</p><div class="row" style="justify-content:center"><a class="btn" href="checker.html">Check a site</a></div></div>`;
 return `<div class="hist-list">${items.map(h=>{const cls=gradeClass(h.grade);return `<button class="hist" type="button" data-url="${esc(h.url||('https://'+h.host))}">
  <span class="hist-ic ${cls}" aria-hidden="true">${esc(h.grade??'?')}</span>
  <span class="hist-main"><span class="hist-q">${esc(h.host)}</span>
  <span class="hist-meta">${h.overall!=null?h.overall+'/100 · ':''}${esc((h.at||'').slice(0,10))}</span></span>
  <span class="arrow" aria-hidden="true">›</span></button>`}).join('')}</div>`;}
export function bindHistoryRows(root){
 root.querySelectorAll('.hist[data-url]').forEach(b=>b.onclick=()=>location.href='checker.html?url='+encodeURIComponent(b.dataset.url));}
export function resultCards(r){
 const cls=gradeClass(r.grade);
 const human=r.grade==='?'?'Not enough evidence to grade this page.':esc(r.verdict);
 return `<article class="result-card ${cls}" aria-live="polite">
 <div class="result-top">
  <div class="verdict-ic" aria-hidden="true">${esc(r.grade??'?')}</div>
  <p class="human">${human}</p>
  <p class="state-line">${t('Grade')} ${esc(r.grade??'?')} · ${r.scores.overall??'—'}/100 · ${t('Confidence')} ${esc(r.confidence)}</p>
  <p class="checked-url">${esc(r.finalUrl||r.url)}</p>
 </div>
 <div class="score-row">${metric(r.scores.readability,t('Readability'))}${metric(r.scores.crawler,t('Crawler access'))}${metric(r.scores.citation,t('Citation readiness'))}</div>
 <div class="evidence"><p class="lbl">${t('Plain-words explanation')}</p>
  <p class="reason" id="ai-out">${t('Deterministic score above. AI (Groq) can explain it — it never changes the score.')}</p></div>
 ${r.fixFirst?.length?`<div class="evidence"><p class="lbl">${t('Fix first')}</p><ol class="fix-list">${r.fixFirst.slice(0,3).map(f=>`<li>${esc(f)}</li>`).join('')}${r.fixFirst.length>3?`<li>+${r.fixFirst.length-3} more in Evidence below</li>`:''}</ol></div>`
  :`<div class="evidence"><p class="ok">✓ ${t('Nothing failing in this check.')}</p></div>`}
 <div class="evidence"><p class="lbl">${t('Evidence')}</p>
  <ul class="checks">${r.checks.map(c=>`<li><span class="check-ic ${c.state===true?'ok':c.state===false?'bad':'warn'}" aria-hidden="true">${c.state===true?'✓':c.state===false?'✗':'?'}</span><span><b>${esc(c.label)}</b><span class="detail">${esc(c.detail||'')}</span></span></li>`).join('')}</ul></div>
 <div class="result-actions">
  <button class="btn" id="ai-btn" type="button">${t('Explain with AI')}</button>
  <button class="btn ghost" id="share-btn" type="button">${t('Share result')}</button>
  <button class="btn ghost" id="again-btn" type="button">${t('Check another site')}</button>
 </div></article>`;}
export function checkForm(page,onResult,placeholder='https://your-site.com'){
 const last=new URLSearchParams(location.search).get('url')||history()[0]?.url||'';
 page.insertAdjacentHTML('beforeend',`<div id="check-home"><div class="card tool-card"><label for="cu">${t('Site URL')}</label>
 <form class="inline" id="cf"><input id="cu" type="text" inputmode="url" autocomplete="url" required placeholder="${placeholder}" value="${esc(last)}">
 <button>${t('Check now')}</button></form>
 <p class="hint">${t('Public https site.')} ${last?t('Pre-filled from your last check — edit freely.'):t('Real server-side check, no login.')}</p>
 </div>
 <div class="examples-head"><h2>${t('Try an example')}</h2><p>${t('One tap, real check')}</p></div>
 <div class="examples">${['https://example.com','https://camillodantas.com'].map((u,i)=>`<button class="ex" type="button" data-ex="${u}"><span class="num">${i+1}</span><span class="q">${u.replace('https://','')}</span><span class="arrow" aria-hidden="true">›</span></button>`).join('')}</div>
 <div id="recent"></div></div><div id="cout" aria-live="polite"></div>`);
 const out=page.querySelector('#cout'),input=page.querySelector('#cu'),form=page.querySelector('#cf');
 const renderRecent=()=>{const r=page.querySelector('#recent');const items=history().slice(0,5);
  r.innerHTML=items.length?`<div class="examples-head"><h2>${t('Recent checks')}</h2><p>${t('On this device')}</p></div>${historyRows(items)}`:'';
  bindHistoryRows(r);};
 renderRecent();
 page.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{input.value=b.dataset.ex;form.requestSubmit()});
 const deep=new URLSearchParams(location.search).get('url');if(deep)setTimeout(()=>form.requestSubmit(),50);
 form.onsubmit=async e=>{e.preventDefault();
  out.innerHTML=`<div class="checking"><div class="scan" aria-hidden="true"><span></span></div><p>Checking robots, sitemap, HTML, structured data…</p></div>`;
  const btn=form.querySelector('button');btn.disabled=true;
  try{let v=input.value.trim();if(v&&!/^https?:\/\//i.test(v))v='https://'+v;
   const r=await apiCheck(v);
   const home=page.querySelector('#check-home');
   out.innerHTML=`<button class="back" type="button" id="result-back">‹ New check</button><div id="result-body"></div>`;
   const body=out.querySelector('#result-body');onResult(r,body);bindResultActions(r,body);
   if(home)home.hidden=true;
   out.querySelector('#result-back').onclick=()=>{out.innerHTML='';if(home)home.hidden=false;input.focus();scrollTo({top:0,behavior:'smooth'})};
   renderRecent();scrollTo({top:0,behavior:'smooth'});}
  catch{out.innerHTML=`<div class="empty"><div class="empty-ic" aria-hidden="true">?</div><h3>Could not check that URL</h3><p>Use a public https site, or wait a minute if rate-limited. Nothing was saved.</p></div>`}
  finally{btn.disabled=false}};}
export {dashboardStats};
export function bindResultActions(r,out){
 const share=out.querySelector('#share-btn'),ai=out.querySelector('#ai-btn'),aiOut=out.querySelector('#ai-out'),again=out.querySelector('#again-btn');
 if(again)again.onclick=()=>{const back=document.querySelector('#result-back');if(back)back.click();const input=document.querySelector('#cu');if(input)input.value=''};
 if(share)share.onclick=async()=>{const u=location.origin+location.pathname+'?url='+encodeURIComponent(r.finalUrl||r.url);
  const text=`AI Checker: grade ${r.grade} · ${r.scores.overall??'—'}/100 — ${r.finalUrl||r.url}`;
  if(navigator.share){try{await navigator.share({title:'AI Visibility Checker',text,url:u});return}catch{}}
  try{await navigator.clipboard.writeText(u);toast(t('Link copied ✓'));share.textContent=t('Link copied ✓')}
  catch{share.textContent=u}};
 if(ai)ai.onclick=async()=>{ai.disabled=true;aiOut.textContent=t('Explaining…');
  try{const d=await (await fetch('/api/ai',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({url:r.finalUrl||r.url,grade:r.grade,scores:r.scores,confidence:r.confidence,checks:(r.checks||[]).map(c=>({label:c.label,state:c.state,detail:String(c.detail||'').slice(0,160)})),fixFirst:r.fixFirst,lang:lang(),evidence:(r.checks||[]).map(c=>({id:c.id||c.label,label:c.label,state:c.state,detail:String(c.detail||'').slice(0,200)}))})})).json();
   aiOut.textContent=(d.text||'Explanation unavailable.')+' ('+(d.provider==='groq'?'Groq assistive':'local deterministic')+' — score unchanged.)'}
  catch{aiOut.textContent='Explanation unavailable right now. The evidence below is complete.'}
  ai.disabled=false};}
