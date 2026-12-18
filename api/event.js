// Aggregate usage log (no PII): structured line in runtime logs = auditable
// proof of real checks for the Merry Users criterion. Rate-limited.
import { sanitizeEvent } from '../usage-core.js';
const hits=new Map();
export default async function handler(req,res){
  res.setHeader('content-type','application/json; charset=utf-8');
  res.setHeader('cache-control','no-store');
  if(req.method!=='POST'){res.statusCode=405;return res.end(JSON.stringify({error:'method_not_allowed'}));}
  const ip=String(req.headers['x-forwarded-for']||'unknown').split(',')[0].trim();
  const now=Date.now(); const arr=(hits.get(ip)||[]).filter(t=>now-t<60000); arr.push(now); hits.set(ip,arr);
  if(hits.size>5000)hits.clear();
  if(arr.length>60){res.statusCode=429;return res.end(JSON.stringify({error:'rate_limited'}));}
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body)}catch{body=null}}
  const ev=sanitizeEvent(body||{});
  if(!ev){res.statusCode=400;return res.end(JSON.stringify({error:'invalid_event'}));}
  console.log(JSON.stringify({kind:'usage',...ev}));
  res.statusCode=202; return res.end(JSON.stringify({ok:true}));
}
