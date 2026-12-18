// Groq assistive explanation. Key server-side only (Vercel env GROQ_API_KEY).
// Falls back to deterministic local explanation; AI never changes the score.
import {aiPrompt,localExplain,sanitizeAiText} from '../ai-core.js';
const hits=new Map();
function rateLimited(ip){const now=Date.now();const a=(hits.get(ip)||[]).filter(t=>now-t<60000);a.push(now);hits.set(ip,a);if(hits.size>5000)hits.clear();return a.length>10}
export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({error:'method'});
  const ip=req.headers['x-forwarded-for']?.split(',')[0]||'unknown';
  if(rateLimited(ip)){let rb;try{rb=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{} return res.status(200).json({provider:'local',text:rb?localExplain(rb):'Rate limited — deterministic evidence below is complete.',note:'rate_limited'});}
  let r;try{r=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{return res.status(400).json({error:'bad_json'})}
  if(!r||!r.scores)return res.status(400).json({error:'bad_result'});
  const key=process.env.GROQ_API_KEY;
  if(!key){ // Shared Groq secret lives in Cloudflare (TrustLens); proxy server-to-server, key never exposed.
    try{const p=aiPrompt(r);const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),12000);
     const g=await fetch('https://trustlens.camillodantas.com/api/ai',{method:'POST',signal:ctrl.signal,headers:{'content-type':'application/json','user-agent':'AI-Visibility-Checker/1.0'},body:JSON.stringify({mode:'checker',lang:r.lang==='pt'?'pt':'en',text:p.user.slice(0,3900)})});
     clearTimeout(t);const d=await g.json();const text=sanitizeAiText(d.reply);
     if(g.ok&&text)return res.status(200).json({provider:'groq',model:d.model||'openai/gpt-oss-120b',text,note:'AI explains only; score is deterministic.'});
    }catch{}
    return res.status(200).json({provider:'local',text:localExplain(r),note:'Groq unavailable; deterministic explanation.'});}
  try{
    const p=aiPrompt(r);
    const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),12000);
    const g=await fetch('https://api.groq.com/openai/v1/chat/completions',{method:'POST',signal:ctrl.signal,
      headers:{'content-type':'application/json',authorization:'Bearer '+key,'user-agent':'AI-Visibility-Checker/1.0 (+https://checker.camillodantas.com)'},
      body:JSON.stringify({model:'openai/gpt-oss-120b',messages:[{role:'system',content:p.system},{role:'user',content:p.user}],max_tokens:220,temperature:0.2})});
    clearTimeout(t);
    if(!g.ok)throw new Error('groq_'+g.status);
    const d=await g.json();const text=sanitizeAiText(d.choices?.[0]?.message?.content);
    if(!text)throw new Error('empty');
    return res.status(200).json({provider:'groq',model:'openai/gpt-oss-120b',text,note:'AI explains only; score is deterministic.'});
  }catch{return res.status(200).json({provider:'local',text:localExplain(r),note:'Groq unavailable; deterministic explanation.'})}
}
