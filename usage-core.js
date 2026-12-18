// Privacy-preserving usage proof: aggregate events only, never PII.
// A check event carries grade + source tag, not who ran it or their email.
const EVENTS = new Set(['page_view','check_completed','rescue_downloaded','compare_completed','share_copied','signup_opt_in','demo_started']);
const cleanTag = s => String(s||'direct').toLowerCase().replace(/[^a-z0-9_-]/g,'').slice(0,40) || 'direct';
export function sanitizeEvent(input={}){
  const event = String(input.event||'');
  if(!EVENTS.has(event)) return null;
  const grade = /^[A-F]$/.test(String(input.grade||'')) ? input.grade : null;
  const score = Number.isFinite(Number(input.score)) ? Math.max(0,Math.min(100,Math.round(Number(input.score)))) : null;
  return { event, grade, score, source: cleanTag(input.source),
    host: null, // never log checked host (may reveal user's client)
    at: new Date().toISOString() };
}
export function consentRecord(input={}){
  const name=String(input.name||'').trim().slice(0,80);
  const quote=String(input.quote||'').trim().slice(0,300);
  if(input.consent!==true || !name || !quote) return null;
  return { name, segment:String(input.segment||'').trim().slice(0,80),
    site:(()=>{try{return new URL(String(input.site||'')).href.slice(0,300)}catch{return ''}})(),
    quote, consent:true, at:new Date().toISOString() };
}
