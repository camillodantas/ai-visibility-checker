// AI Visibility Checker core v2 — pure, tested, no network.
// Padrão Open Citation Share + Agência 10/10: scores separados, confiança,
// desconhecido nunca penaliza, fix-first por impacto.
export const AI_BOTS = ['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','PerplexityBot','Perplexity-User','Google-Extended','Applebot-Extended','meta-externalagent','CCBot','Bytespider','cohere-ai'];
const clamp = n => Math.max(0, Math.min(100, Math.round(n)));
const stripTags = h => String(h||'').replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const attr = (tag,name)=>{const m=tag.match(new RegExp(name+'\\s*=\\s*["\']([^"\']*)["\']','i'));return m?m[1]:null};
const metaContent=(html,key,val)=>{for(const tag of html.match(/<meta\b[^>]*>/gi)||[]){if((attr(tag,key)||'').toLowerCase()===val)return attr(tag,'content')}return null};

export function parseRobots(text){
  const groups=[]; let cur=null;
  for(const raw of String(text||'').split(/\r?\n/)){
    const line=raw.replace(/#.*$/,'').trim(); if(!line) continue;
    const m=line.match(/^([^:]+):\s*(.*)$/); if(!m) continue;
    const key=m[1].trim().toLowerCase(), val=m[2].trim();
    if(key==='user-agent'){ if(!cur||cur.rules.length){cur={agents:[],rules:[]};groups.push(cur);} cur.agents.push(val.toLowerCase()); }
    else if((key==='disallow'||key==='allow')&&cur) cur.rules.push({type:key,path:val});
    else if(key==='sitemap') (groups.sitemaps??=[]).push(val);
  }
  return groups;
}
function globMatch(pat,path){ // linear-ish glob, no regex (ReDoS-safe)
  const anchored=pat.endsWith('$'); if(anchored)pat=pat.slice(0,-1);
  const parts=pat.split('*'); let pos=0;
  for(let i=0;i<parts.length;i++){const part=parts[i]; if(!part)continue;
    const idx=path.indexOf(part,pos); if(idx<0)return false;
    if(i===0&&idx!==0)return false; pos=idx+part.length;}
  return anchored?pos===path.length:true;
}
export const BOT_CATEGORIES={search:['OAI-SearchBot','Claude-SearchBot','PerplexityBot'],user:['ChatGPT-User','Perplexity-User'],training:['GPTBot','ClaudeBot','Google-Extended','Applebot-Extended','meta-externalagent','CCBot','Bytespider','cohere-ai']};
export function botAllowed(groups, bot, path='/'){
  const b=bot.toLowerCase();
  const specific=groups.filter(g=>g.agents.includes(b));
  const use=specific.length?specific:groups.filter(g=>g.agents.includes('*'));
  let best=null;
  for(const g of use) for(const r of g.rules){
    if(!r.path) continue;
    if(globMatch(r.path.slice(0,200),path.slice(0,500)) && (!best||r.path.length>best.path.length||(r.path.length===best.path.length&&r.type==='allow'))) best=r;
  }
  return best ? best.type==='allow' : true;
}
function jsonLd(html){
  const blocks=[...(html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)||[])];
  const types=[],authors=[]; let parsed=0;
  for(const b of blocks){
    const raw=b.replace(/<script[^>]*>/i,'').replace(/<\/script>/i,'').trim();
    try{ const data=JSON.parse(raw); parsed++;
      const walk=o=>{ if(!o||typeof o!=='object')return;
        if(o['@type']){types.push(...[].concat(o['@type'])); if([].concat(o['@type']).includes('Person')&&o.name)authors.push(o.name);}
        if(o.author){ for(const a of [].concat(o.author)){ if(a&&a.name)authors.push(a.name); else if(typeof a==='string')authors.push(a);} }
        Object.values(o).forEach(walk); };
      walk(data);
    }catch{}
  }
  return {blocks:blocks.length,parsed,types:[...new Set(types)],authors:[...new Set(authors)]};
}
// evidence: {url, robotsText|null, llms|null|bool, llmsText?, html|null, headers?, status?, finalUrl?, sitemapOk?}
export function evaluate(ev){
  let url; try{ url=new URL(ev.url); }catch{ return {error:'invalid_url'}; }
  const checks=[]; const add=(id,dim,state,label,fix,weight=1,detail='')=>checks.push({id,dim,state,label,fix,weight,detail});
  const h=ev.headers||null;
  add('https','readability',url.protocol==='https:','HTTPS','Serve the site over HTTPS.',3);
  add('clean-url','readability',url.pathname.length<80&&!/[?].{40,}/.test(url.search),'Clean, readable URL','Shorten the URL path and drop tracking parameters.',1,url.pathname);
  if(h){
    add('status','readability',ev.status>=200&&ev.status<300,'Page returns HTTP 200','Fix redirects/errors so crawlers land on a live page.',3,'HTTP '+ev.status);
    const ct=(h['content-type']||'').toLowerCase();
    add('html-type','readability',ct.includes('text/html'),'Served as HTML','Serve crawlable HTML, not only a JS shell or PDF.',2,ct.split(';')[0]);
    const xr=(h['x-robots-tag']||'').toLowerCase();
    add('x-robots','crawler',!/noindex|none/.test(xr),'No X-Robots-Tag noindex','Remove the X-Robots-Tag noindex header.',3,xr||'absent');
  }
  let blocked=[], sitemaps=[];
  if(ev.robotsText==null){ add('robots','crawler',null,'robots.txt could not be read (network/blocked)','Verify robots.txt manually; unknown is not a failure.',4); }
  else{
    const groups=parseRobots(ev.robotsText); sitemaps=groups.sitemaps||[];
    blocked=AI_BOTS.filter(b=>!botAllowed(groups,b,url.pathname||'/'));
    add('robots','crawler',blocked.length===0, blocked.length?`AI crawlers blocked (${blocked.length}/${AI_BOTS.length})`:`All ${AI_BOTS.length} AI crawlers allowed`,'Remove Disallow rules for AI crawlers you want citing you.',4,blocked.join(', ')||AI_BOTS.join(', '));
    add('sitemap','crawler',sitemaps.length>0,'Sitemap declared in robots.txt','Add a Sitemap: line to robots.txt.',2,sitemaps[0]||'');
    if(ev.sitemapOk!==undefined&&ev.sitemapOk!==null) add('sitemap-live','crawler',!!ev.sitemapOk,'Sitemap URL is live','Fix the sitemap URL so crawlers can fetch it.',2);
  }
  const llmsKnown = ev.llms!==null&&ev.llms!==undefined;
  if(!llmsKnown) add('llms','citation',null,'llms.txt could not be verified','Optional: publish /llms.txt pointing AI systems to your best pages.',1);
  else add('llms','citation',!!ev.llms,'llms.txt present','Optional: publish /llms.txt pointing AI systems to your best pages.',1);
  let facts={};
  if(ev.html==null){ add('html','citation',null,'Page HTML could not be read (network/blocked)','Verify title, meta description, author and structured data manually.',4); }
  else{
    const html=ev.html, text=stripTags(html), words=text?text.split(' ').length:0;
    const title=(html.match(/<title[^>]*>([^<]*)<\/title>/i)||[])[1]?.trim()||'';
    const desc=metaContent(html,'name','description')||'';
    const robotsMeta=(metaContent(html,'name','robots')||'').toLowerCase();
    const canonical=(()=>{for(const tag of html.match(/<link\b[^>]*>/gi)||[]){if((attr(tag,'rel')||'').toLowerCase()==='canonical')return attr(tag,'href')}return null})();
    const lang=attr((html.match(/<html\b[^>]*>/i)||[''])[0],'lang');
    const h1s=[...(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)||[])].map(x=>stripTags(x)).filter(Boolean);
    const ld=jsonLd(html);
    const authorMeta=metaContent(html,'name','author');
    const ogTitle=metaContent(html,'property','og:title');
    facts={title,descriptionLength:desc.length,canonical,lang,h1:h1s[0]||null,words,jsonLdTypes:ld.types,authors:ld.authors.length?ld.authors:(authorMeta?[authorMeta]:[])};
    add('noindex','crawler',!/noindex|none/.test(robotsMeta),'No meta robots noindex','Remove noindex — AI crawlers honor it.',3,robotsMeta||'absent');
    add('title','citation',title.length>=15&&title.length<=120,'Descriptive page title (15–120 chars)','Write a clear, specific <title> naming the topic and audience.',3,title);
    add('meta','citation',desc.length>=70&&desc.length<=200,'Meta description (70–200 chars)','Add a meta description answering the buyer question directly.',2,desc.length+' chars');
    add('h1','citation',h1s.length===1,'Exactly one clear H1','Use one H1 that states the page topic plainly.',2,h1s[0]||'none');
    add('canonical','citation',!!canonical,'Canonical URL declared','Add rel=canonical so citations consolidate on one URL.',2,canonical||'');
    add('lang','readability',!!lang,'Page language declared','Add lang to <html> so AI systems match language and region.',1,lang||'');
    add('schema','citation',ld.parsed>0,'Valid structured data (JSON-LD)','Add schema.org JSON-LD (Article/Organization/FAQ) that parses.',3,ld.types.join(', ')||(ld.blocks?'invalid JSON-LD':'none'));
    add('author','citation',facts.authors.length>0,'Named author signal','Name a real author with a profile page — anonymous pages are cited less.',3,facts.authors.join(', '));
    add('og','citation',!!ogTitle,'Open Graph title','Add og:title/og:description for clean sharing and entity matching.',1,ogTitle||'');
    add('depth','citation',words>=300,'Substantive readable text (300+ words)','Publish enough server-rendered text for an AI to quote — JS-only shells are invisible.',2,words+' words');
  }
  const dims={};
  for(const dim of ['readability','crawler','citation']){
    const all=checks.filter(c=>c.dim===dim), known=all.filter(c=>c.state!==null);
    const tw=known.reduce((a,c)=>a+c.weight,0), aw=all.reduce((a,c)=>a+c.weight,0);
    // thin evidence = unknown dimension, never a fake zero
    dims[dim]=(known.length&&tw/aw>=0.4)?clamp(100*known.filter(c=>c.state).reduce((a,c)=>a+c.weight,0)/tw):null;
  }
  const known=checks.filter(c=>c.state!==null);
  const confidence=clamp(100*known.reduce((a,c)=>a+c.weight,0)/checks.reduce((a,c)=>a+c.weight,0));
  const overallVals=Object.values(dims).filter(v=>v!==null);
  const htmlKnown=checks.some(c=>c.id==='status'&&c.state===true)&&!!ev.html;
  const overall=(overallVals.length&&confidence>=70&&htmlKnown)?clamp(overallVals.reduce((a,b)=>a+b,0)/overallVals.length):null; // low confidence = unknown, never fake A
  const fixFirst=[...checks].filter(c=>c.state===false).sort((a,b)=>b.weight-a.weight).map(c=>c.fix);
  const grade=overall===null?'?':overall>=90?'A':overall>=80?'B':overall>=65?'C':overall>=50?'D':'F';
  const verdict=overall===null?'Not enough evidence — verify manually.':
    overall>=80?'AI-readable. Now earn citations: clear answers, named author, structured data.':
    overall>=50?'Partly readable. Fix the failures below before AI answers can cite you reliably.':
    'Hard for AI to read. Fix the failures below first.';
  const safeUrl=u=>{try{const x=new URL(u);x.username='';x.password='';x.search='';return x.href}catch{return ''}};
  return {url:safeUrl(url.href),finalUrl:safeUrl(ev.finalUrl||url.href),botCategories:BOT_CATEGORIES,grade,scores:{overall,...dims},confidence,provisional:confidence<70||!htmlKnown,
    blockedBots:blocked,sitemaps,facts,checks,fixFirst,verdict,
    honesty:'Measures AI-readability and citation readiness, not truth, ranking, or guaranteed citation.'};
}
export const EXAMPLES={
  strong:{label:'Strong example (simulation)',evidence:{url:'https://example-publisher.com/guide',status:200,headers:{'content-type':'text/html; charset=utf-8'},sitemapOk:true,robotsText:'User-agent: *\nAllow: /\nSitemap: https://example-publisher.com/sitemap.xml',llms:true,html:'<html lang="en"><head><title>Complete Guide to AI Visibility for Publishers</title><meta name="description" content="A practical, evidence-based guide to being cited by AI answers, with named authors, original data and clear answers."><link rel="canonical" href="https://example-publisher.com/guide"><meta property="og:title" content="AI Visibility Guide"><script type="application/ld+json">{"@type":"Article","author":{"@type":"Person","name":"Jane Doe"}}</script></head><body><h1>AI Visibility Guide</h1><p>'+'evidence based guidance for publishers who want ai answers to cite their work accurately '.repeat(40)+'</p></body></html>'}},
  weak:{label:'Weak example (simulation)',evidence:{url:'http://example-shop.com/page?id=12345678901234567890123456789012345678901234567890',status:200,headers:{'content-type':'text/html','x-robots-tag':'noindex'},robotsText:'User-agent: GPTBot\nDisallow: /\nUser-agent: ClaudeBot\nDisallow: /',llms:false,html:'<html><head><title>Home</title><meta name="robots" content="noindex"></head><body><p>Welcome</p></body></html>'}}
};
