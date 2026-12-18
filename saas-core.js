// SaaS workspace core — pure, testable. Beta workspace lives on the user's
// device (localStorage); no password and no PII ever leave the browser.
// Server accounts/billing are planned, never faked.
const clean=(s,n)=>String(s??'').trim().slice(0,n);
export function validateSignup(i={}){
  const name=clean(i.name,80), email=clean(i.email,120).toLowerCase(),
    company=clean(i.company,80), site=clean(i.site,300);
  const errors=[];
  if(name.length<2)errors.push('name');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))errors.push('email');
  let siteUrl='';
  if(site){try{const u=new URL(site.startsWith('http')?site:'https://'+site);
    if(!['http:','https:'].includes(u.protocol))throw 0;siteUrl=u.href}catch{errors.push('site')}}
  if(i.consent!==true)errors.push('consent');
  if(errors.length)return{ok:false,errors};
  return{ok:true,user:{name,email,company,site:siteUrl,plan:'free-beta',
    createdAt:new Date().toISOString()}};
}
export function addProject(list,url){
  let u;try{u=new URL(String(url).startsWith('http')?url:'https://'+url)}catch{return{ok:false,error:'invalid_url'}}
  if(!['http:','https:'].includes(u.protocol)||u.username||u.password)return{ok:false,error:'invalid_url'};
  const host=u.hostname.toLowerCase();
  const items=Array.isArray(list)?list:[];
  if(items.some(p=>p.host===host))return{ok:false,error:'duplicate',items};
  return{ok:true,items:[...items,{host,url:u.href,addedAt:new Date().toISOString(),lastScore:null,lastGrade:null,lastCheck:null}]};
}
export function recordCheck(history,result,cap=100){
  if(!result||!result.url||!result.scores)return Array.isArray(history)?history:[];
  let host='';try{host=new URL(result.url).hostname}catch{return history||[]}
  const entry={host,url:result.url,grade:result.grade??null,
    overall:result.scores.overall??null,readability:result.scores.readability??null,
    crawler:result.scores.crawler??null,citation:result.scores.citation??null,
    confidence:result.confidence??null,fixFirst:(result.fixFirst||[]).slice(0,3),at:new Date().toISOString()};
  return[entry,...(Array.isArray(history)?history:[])].slice(0,cap);
}
export function dashboardStats(projects=[],history=[]){
  const scores=history.map(h=>h.overall).filter(Number.isFinite);
  const hosts=new Set(history.map(h=>h.host));
  return{projects:projects.length,checks:history.length,sitesChecked:hosts.size,
    avgScore:scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null,
    bestScore:scores.length?Math.max(...scores):null,
    lastCheck:history[0]?.at??null};
}
export const PLANS=[
 {id:'free',name:'Free Checker',price:'US$0',status:'live',
  features:['Unlimited public checks (fair use)','13 AI crawlers + E-E-A-T','Rescue Pack basic files','Benchmark + compare']},
 {id:'rescue',name:'Rescue Pack',price:'US$49',status:'planned',
  features:['Full correction files','Competitor gap report','Verify delta after publishing','Priority written support']},
 {id:'monitor',name:'Monitoring',price:'US$29/mo',status:'planned',
  features:['Weekly re-checks + alerts','Score history per site','Embed badge + API','Team workspace']},
 {id:'audit',name:'Deep GEO Audit',price:'US$1,900',status:'live-consulting',
  features:['Audit by Camillo Dantas','90-day plan, written/async','BR: R$7,900 · Monthly US$2,500','No citation guarantee']}];
