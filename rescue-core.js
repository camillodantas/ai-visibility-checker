// Citation Rescue OS — pure core: diagnose -> rescue pack -> verify delta.
// No network, no storage. Generates files the site owner reviews and publishes;
// never claims citation/ranking guarantees.
import { AI_BOTS } from './checker-core.js';

const clean = (s, max=200) => String(s||'').replace(/[<>\r\n]/g,' ').trim().slice(0,max);

export function robotsPatch(origin){
  let host='example.com'; try{ host=new URL(origin).origin; }catch{}
  return ['# AI crawler access — review before publishing',
    ...AI_BOTS.flatMap(b=>[`User-agent: ${b}`,'Allow: /','']),
    `Sitemap: ${host}/sitemap.xml`,''].join('\n');
}
export function llmsTxt({name,url,description,pages=[]}={}){
  const lines=[`# ${clean(name)||'Website'}`, '', `> ${clean(description,300)||'Key pages for AI systems.'}`,'','## Key pages'];
  for(const p of pages.slice(0,20)){ if(p&&p.url) lines.push(`- [${clean(p.title)||p.url}](${clean(p.url,500)})`); }
  if(lines.length===5 && url) lines.push(`- [Home](${clean(url,500)})`);
  return lines.join('\n')+'\n';
}
export function jsonLdSnippet({name,url,author}={}){
  const obj={'@context':'https://schema.org','@type':'WebSite',name:clean(name)||'Website',url:clean(url,500)};
  if(author) obj.author={'@type':'Person',name:clean(author)};
  return `<script type="application/ld+json">\n${JSON.stringify(obj,null,2)}\n</script>`;
}
export function rescuePack(result, site={}){
  const failed=(result?.checks||[]).filter(c=>c.state===false);
  return {
    generated_for: clean(site.url||result?.url,500),
    fixes: failed.map(c=>({id:c.id,fix:c.fix,impact:c.weight})),
    files:{ 'robots-ai-patch.txt':robotsPatch(site.url||result?.url),
            'llms.txt':llmsTxt(site), 'json-ld-snippet.html':jsonLdSnippet(site) },
    verify:'Re-run the checker after publishing; compare score delta. Readiness only — no citation guarantee.'
  };
}
export function scoreDelta(before, after){
  const ov=x=>Number(x?.scores?.overall??x?.overall??x); const b=ov(before), a=ov(after);
  if(!Number.isFinite(b)||!Number.isFinite(a)) return null;
  return {before:b,after:a,delta:Math.round((a-b)*10)/10};
}
export function compare(a,b){
  const d=scoreDelta(b,a); if(!d) return null;
  return {winner:d.delta>0?'a':d.delta<0?'b':'tie', gap:Math.abs(d.delta), a:Number(a?.scores?.overall??a?.overall??a), b:Number(b?.scores?.overall??b?.overall??b)};
}
