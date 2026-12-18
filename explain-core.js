// Built-in grounded explainer: answers ONLY from the measured evidence.
// Grok/xAI API has NO free tier (verified Dec 2026) — not used. This
// deterministic grounded engine is the shipped explainer: zero cost,
// zero hallucinated facts, declared in the UI.
export function explain(result, eeat, lang='en'){
  const pt=lang==='pt'; const s=result?.scores||{};
  const failed=(result?.checks||[]).filter(c=>c.state===false);
  const unknown=(result?.checks||[]).filter(c=>c.state===null);
  const top=failed.slice().sort((a,b)=>b.weight-a.weight).slice(0,3);
  const L=pt?{
    head:`${result?.url} — nota ${result?.grade}, ${s.overall}/100 (confiança ${result?.confidence}).`,
    why:'Por que importa: respostas de IA citam páginas que conseguem ler e verificar. Cada falha abaixo é evidência medida, não opinião.',
    fix:'Corrija primeiro:', none:'Nada falhando nas checagens medidas. Próximo passo: dados originais e respostas claras para merecer citação.',
    unk:'Não verificado (não é falha):', eeat:'E-E-A-T (verificabilidade pública):',
    next:'Próximo passo comercial honesto: baixe o Rescue Pack, publique, rode de novo e compare o delta. Sem garantia de citação.'}:{
    head:`${result?.url} — grade ${result?.grade}, ${s.overall}/100 (confidence ${result?.confidence}).`,
    why:'Why it matters: AI answers cite pages they can read and verify. Every failure below is measured evidence, not opinion.',
    fix:'Fix first:', none:'Nothing failing in the measured checks. Next: original data and clear answers to earn citations.',
    unk:'Not verified (not a failure):', eeat:'E-E-A-T (public verifiability):',
    next:'Honest next step: download the Rescue Pack, publish, re-run and compare the delta. No citation guarantee.'};
  const lines=[L.head,L.why,'',
    ...(top.length?[L.fix,...top.map((c,i)=>`${i+1}. ${c.label} — ${c.fix}`)]:[L.none])];
  if(eeat) lines.push('',`${L.eeat} Site ${eeat.siteEEAT??'?'}/100 · Author ${eeat.authorEEAT??'?'}/100 · Verifiability Weight ${eeat.veracityWeight??'?'}/100 · Low-verifiability pattern ${eeat.forgeryRisk??'?'}/100 (confidence ${eeat.confidence}).`,eeat.honesty);
  if(unknown.length) lines.push('',L.unk+' '+unknown.map(c=>c.label).join('; '));
  lines.push('',L.next);
  return {engine:'builtin-grounded',lang,text:lines.join('\n'),
    factsUsed:{grade:result?.grade,overall:s.overall,failed:failed.map(c=>c.id),unknown:unknown.map(c=>c.id)}};
}
export function answerQuestion(result,eeat,q,lang='en'){
  const t=String(q||'').toLowerCase(); const pt=lang==='pt';
  const failed=(result?.checks||[]).filter(c=>c.state===false);
  if(/author|autor|eeat|e-e-a-t|trust|confian/.test(t)&&eeat)
    return pt?`Site E-E-A-T ${eeat.siteEEAT??'?'}/100, Author ${eeat.authorEEAT??'?'}/100, Peso de Verificabilidade ${eeat.veracityWeight??'?'}/100. ${eeat.honesty}`
             :`Site E-E-A-T ${eeat.siteEEAT??'?'}/100, Author ${eeat.authorEEAT??'?'}/100, Verifiability Weight ${eeat.veracityWeight??'?'}/100. ${eeat.honesty}`;
  if(/fix|corrig|first|primeiro|prior/.test(t))
    return failed.length?failed.slice().sort((a,b)=>b.weight-a.weight).slice(0,3).map((c,i)=>`${i+1}. ${c.fix}`).join('\n')
      :(pt?'Nada falhando nas checagens medidas.':'Nothing failing in the measured checks.');
  if(/block|bloque|bot|crawler|gpt|claude|perplexity/.test(t)){
    const robotsCheck=(result?.checks||[]).find(c=>c.id==='robots');
    if(robotsCheck&&robotsCheck.state===null) return pt?'robots.txt não pôde ser lido — desconhecido, não é liberação. Verifique manualmente.':'robots.txt could not be read — unknown, not a pass. Verify manually.';
    return (result?.blockedBots?.length?`Blocked: ${result.blockedBots.join(', ')}. `:'No AI crawler blocked in robots.txt. ')+
      (pt?'Remova Disallow só dos crawlers de busca que você quer citando você; treino é escolha sua.':'Remove Disallow only for search crawlers you want citing you; training bots are your choice.');}
  return explain(result,eeat,lang).text;
}
