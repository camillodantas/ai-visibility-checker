// Assistive AI layer (TrustLens methodology): Groq explains, never scores.
// Deterministic fallback always available; verdict/score untouched by AI.
export function aiPrompt(r){
  const line=c=>`[${c.label}] ${String(c.detail||'').slice(0,160)}`.trim();
  const fails=(r.checks||[]).filter(c=>c.state===false||c.state==='fail').map(line);
  const unknown=(r.checks||[]).filter(c=>c.state==null).map(line);
  const passed=(r.checks||[]).filter(c=>c.state===true).slice(0,4).map(line);
  return {system:'You explain AI-visibility check results in plain words. Never invent facts, scores or guarantees. Cite the evidence you use as [Check label] exactly as provided; if a detail is not in the evidence, do not claim it. The deterministic score is final; you only explain what to fix first and why. Max 90 words.',
    user:`Site: ${r.finalUrl||r.url}\nGrade: ${r.grade} Score: ${r.scores?.overall??'—'}/100 Confidence: ${r.confidence}\nFailing: ${fails.join('; ')||'none'}\nUnknown: ${unknown.join('; ')||'none'}\nPassed evidence: ${passed.join('; ')||'none'}\nFix first: ${(Array.isArray(r.fixFirst)?r.fixFirst:[r.fixFirst].filter(Boolean)).join('; ')||'none'}\nExplain in plain words what this means and the first fix.`};
}
export function localExplain(r){
  const f=Array.isArray(r.fixFirst)?r.fixFirst[0]:r.fixFirst;const ev=(r.checks||[]).find(c=>(c.state===false||c.state==='fail')&&c.fix&&f&&String(f).startsWith(String(c.fix).slice(0,24)));const score=r.scores?.overall??'—';
  return f?`Your site scored ${score}/100 (grade ${r.grade}). Fix first: ${f}${ev?` Evidence: [${ev.label}]${ev.detail?' '+ev.detail:''}`:''} This is the highest-impact blocker found in the evidence below. The score is deterministic — AI only explains it, never changes it.`
          :`Your site scored ${score}/100 (grade ${r.grade}) with nothing failing in this check. Keep monitoring: robots, sitemap and structured data can regress silently.`;
}
export function sanitizeAiText(t){return String(t||'').replace(/\s+/g,' ').trim().slice(0,900)}
