// Citation Rescue OS — evidence pack core.
// Turns real usage/proof into an auditable submission bundle. Missing proof
// stays missing: placeholders never count as users, sales, or feedback.
const clean=(s,max=300)=>String(s||'').replace(/[<>]/g,' ').trim().slice(0,max);
const num=x=>Number.isFinite(Number(x))?Number(x):0;
export function evidencePack(input={}){
  const users=(input.users||[]).filter(u=>u&&u.consent===true&&clean(u.name)&&clean(u.quote));
  const peers=(input.peers||[]).filter(p=>p&&clean(p.project)&&clean(p.note));
  const ships=(input.ships||[]).filter(s=>s&&clean(s.version)&&clean(s.change));
  const metrics=input.metrics||{};
  const gates={
    real_user:users.length>=1,
    cohort_5:users.length>=5,
    peer_2_2_1:num(metrics.peer_given)>=2&&peers.length>=2&&ships.some(s=>s.from_peer_feedback===true),
    first_dollar:num(metrics.received_brl)>0||num(metrics.received_usd)>0,
  };
  const rubric_evidence={
    Move:ships.map(s=>`${clean(s.version)}: ${clean(s.change)}`),
    Works:[metrics.live_url?`Live: ${clean(metrics.live_url,500)}`:null,
      num(metrics.tests_green)?`${num(metrics.tests_green)} tests green`:null,
      num(metrics.benchmark_sites)?`${num(metrics.benchmark_sites)} real sites benchmarked`:null].filter(Boolean),
    Users:users.map(u=>`${clean(u.name)} (${clean(u.segment)||'real user'}): “${clean(u.quote)}”`),
    Craft:[metrics.methodology_url?`Methodology: ${clean(metrics.methodology_url,500)}`:null,
      metrics.demo_url?`Demo: ${clean(metrics.demo_url,500)}`:null].filter(Boolean),
  };
  const missing=Object.entries(gates).filter(([,ok])=>!ok).map(([k])=>k);
  return {generated_at:input.generated_at||null,gates,missing,rubric_evidence,
    counts:{consented_users:users.length,peer_notes:peers.length,ships:ships.length,
      checks:num(metrics.checks),unique_visitors:num(metrics.unique_visitors)},
    honesty:'Only consented real users count. Readiness only — no citation, ranking, prize, or revenue guarantee.'};
}
export function revenueLadder(){
  return [
    {tier:'free',offer:'AI Visibility Checker + benchmark',price_usd:0,purpose:'users and proof'},
    {tier:'rescue',offer:'Citation Rescue Pack (robots/llms/JSON-LD + verify delta)',price_usd:49,purpose:'first dollar / self-serve'},
    {tier:'monitor',offer:'Weekly AI-readability monitoring + alerts',price_usd:29,billing:'monthly',purpose:'recurrence'},
    {tier:'audit',offer:'Deep GEO audit + 90-day plan',price_usd:1900,purpose:'high-ticket consulting door'},
  ];
}
