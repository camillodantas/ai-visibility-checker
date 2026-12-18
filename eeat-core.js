// Open Citation Share E-E-A-T merge (eeat-weights/v1 spirit, declared-level
// signals only from the fetched page). Unknown != absent: excluded, lowers
// confidence only. Veracity Weight = sqrt(site x author); measures
// verifiability, never truth or guaranteed citation.
const clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
const has=(h,re)=>re.test(h||'');
export function eeatFromEvidence(result, html){
  const checks=Object.fromEntries((result?.checks||[]).map(c=>[c.id,c.state]));
  const facts=result?.facts||{}; const h=String(html||'');
  let ownHost=''; try{ownHost=new URL(result?.url).hostname}catch{}
  const extLinks=[...h.matchAll(/href=["'](https?:\/\/[^"']+)/gi)].filter(m=>{try{return new URL(m[1]).hostname!==ownHost}catch{return false}}).length;
  const sig=(id,label,state,weight,detail='')=>({id,label,state,weight,detail});
  const site=[
    sig('identity','Identity transparency (Organization/Person schema or OG)',html==null?null:(checks.schema===true||checks.og===true),15,(facts.jsonLdTypes||[]).join(', ')),
    sig('authorship','Authorship system (named author)',checks.author??null,15,(facts.authors||[]).join(', ')),
    sig('sources','Primary-source signals (outbound reference links)',html==null?null:extLinks>=3,20,html==null?'':extLinks+' external links (own host excluded)'),
    sig('editorial','Editorial/about/contact surface',html==null?null:has(h,/about|contact|editorial|correction|privacy|terms|sobre|contato/i),15),
    sig('security','Security & crawlable UX (HTTPS + live HTML)',html==null?null:(checks.https===true&&checks['html-type']!==false),10),
    sig('topical','Topical depth (300+ readable words, clear H1/title)',html==null?null:(checks.depth===true&&checks.h1===true),10,facts.words?facts.words+' words':''),
    sig('corroboration','External corroboration declared (sameAs in schema)',html==null?null:has(h,/sameAs/i),15),
  ];
  const author=[
    sig('named','Author named on page',checks.author??null,30,(facts.authors||[]).join(', ')),
    sig('person-schema','Author as Person entity in JSON-LD',html==null?null:has(h,/"@type"\s*:\s*"Person"/),30),
    sig('profile','Author profile / sameAs link',html==null?null:has(h,/sameAs|linkedin\.com|orcid/i),25),
    sig('bio','Author bio surface',html==null?null:has(h,/author|byline|written by|autor/i),15),
  ];
  const score=list=>{const k=list.filter(s=>s.state!==null);if(!k.length)return null;
    const tw=k.reduce((a,s)=>a+s.weight,0),aw=list.reduce((a,s)=>a+s.weight,0);
    return tw/aw<0.4?null:clamp(100*k.filter(s=>s.state).reduce((a,s)=>a+s.weight,0)/tw)};
  const siteEEAT=score(site),authorEEAT=score(author);
  const veracity=(siteEEAT===null||authorEEAT===null)?null:clamp(Math.sqrt(siteEEAT*authorEEAT));
  // Forgery-risk pattern: anonymous + no schema + thin + no sources. Pattern only.
  const riskSignals=[checks.author===false,checks.schema===false,checks.depth===false,
    html!==null&&extLinks<3,checks.canonical===false];
  const forgeryRisk=html==null?null:clamp(100*riskSignals.filter(Boolean).length/riskSignals.length);
  const all=[...site,...author];
  const confidence=clamp(100*all.filter(s=>s.state!==null).reduce((a,s)=>a+s.weight,0)/all.reduce((a,s)=>a+s.weight,0));
  return {siteEEAT,authorEEAT,veracityWeight:veracity,forgeryRisk,confidence,
    signals:{site,author},weightsVersion:'eeat-weights/v1 (declared-level)',
    honesty:'E-E-A-T here measures public verifiability from this page only — not truth, ranking, or guaranteed AI citation. Unknown signals are excluded, never penalized.'};
}
