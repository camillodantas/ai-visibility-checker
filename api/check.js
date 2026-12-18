// Server-side fetch so real sites work (browser CORS blocks most).
// SSRF-safe: http/https only, DNS resolved and private/reserved IPs blocked,
// redirects re-validated, timeout + size cap, text content only.
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import { evaluate } from '../checker-core.js';
import { eeatFromEvidence } from '../eeat-core.js';
import { explain } from '../explain-core.js';

const hits = new Map();
function rateLimited(ip){
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter(t => now - t < 60000);
  arr.push(now); hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 20;
}
function privateIP(ip){
  if (ip.includes(':')) { // IPv6
    const s = ip.toLowerCase();
    if(s.startsWith('::ffff:')){const t=s.slice(7);
      if(t.includes('.'))return privateIP(t);
      const g=t.split(':');if(g.length===2){const n=(parseInt(g[0],16)<<16)|parseInt(g[1],16);
        return privateIP([n>>>24,(n>>>16)&255,(n>>>8)&255,n&255].join('.'))}return true}
    return s === '::1' || s==='::' || s.startsWith('64:ff9b:') || s.startsWith('2001:db8:') || s.startsWith('fe8') || s.startsWith('fe9') || s.startsWith('fea') ||
      s.startsWith('feb') || s.startsWith('fc') || s.startsWith('fd') || s.startsWith('::ffff:127.') ||
      s.startsWith('::ffff:10.') || s.startsWith('::ffff:192.168.');
  }
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some(n => !(n >= 0 && n <= 255))) return true;
  const [a,b] = p;
  return a===0||a===10||a===127||(a===192&&b===0)||(a===198&&b>=18&&b<=19)||(a===192&&b===88)||(a===198&&b===51)||(a===203&&b===0)||(a===172&&b>=16&&b<=31)||(a===192&&b===168)||
    (a===169&&b===254)||(a===100&&b>=64&&b<=127)||a>=224;
}
async function assertPublic(url){
  if (!['http:','https:'].includes(url.protocol)) throw new Error('protocol');
  if (url.port && !['80','443'].includes(url.port)) throw new Error('port'); // SSRF: web ports only
  if (url.username||url.password) throw new Error('userinfo');
  const host = url.hostname.toLowerCase();
  if (host==='localhost'||host.endsWith('.local')||host.endsWith('.internal')) throw new Error('host');
  if (isIP(host)) { if (privateIP(host)) throw new Error('private'); return; }
  const addrs = await lookup(host, { all: true });
  if (!addrs.length || addrs.some(a => privateIP(a.address))) throw new Error('private');
}
async function grab(rawUrl){
  try{ return await grabInner(rawUrl); }catch{ return null; } // unknown, never 500/oracle
}
async function grabInner(rawUrl){
  let url = new URL(rawUrl);
  for (let hop = 0; hop <= 3; hop++){
    await assertPublic(url);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    try {
      const r = await fetch(url, { redirect:'manual', signal:ctrl.signal,
        headers:{ 'user-agent':'AI-Visibility-Checker/1.0 (+https://camillodantas.com)', accept:'text/html,text/plain,*/*' } });
      if ([301,302,303,307,308].includes(r.status)){
        const loc = r.headers.get('location'); if (!loc) return null;
        url = new URL(loc, url); continue;
      }
      const meta={status:r.status,finalUrl:url.href,headers:Object.fromEntries(['content-type','x-robots-tag','last-modified','cache-control'].map(k=>[k,r.headers.get(k)||'']))};
      if (r.status===404) return {notFound:true,...meta};
      if (!r.ok) return null;
      const type = (r.headers.get('content-type')||'').toLowerCase();
      if (type && !/(text\/|application\/xhtml|application\/xml|\+xml)/.test(type)) return null;
      const reader = r.body.getReader(); const chunks=[]; let total=0;
      while (true){
        const { done, value } = await reader.read(); if (done) break;
        total += value.length; if (total > 512*1024) { await reader.cancel(); break; }
        chunks.push(value);
      }
      return {text:Buffer.concat(chunks).toString('utf8'),...meta};
    } catch { return null; } finally { clearTimeout(timer); }
  }
  return null;
}
export default async function handler(req, res){
  res.setHeader('content-type','application/json; charset=utf-8');
  res.setHeader('cache-control','no-store');
  if (req.method !== 'GET'){ res.statusCode=405; res.setHeader('allow','GET'); return res.end(JSON.stringify({error:'method_not_allowed'})); }
  const ip = String(req.headers['x-forwarded-for']||'unknown').split(',')[0].trim();
  if (rateLimited(ip)){ res.statusCode=429; return res.end(JSON.stringify({error:'rate_limited'})); }
  const raw = new URL(req.url, 'http://localhost').searchParams.get('url') || '';
  let url;
  try { url = new URL(raw); await assertPublic(url); }
  catch { res.statusCode=400; return res.end(JSON.stringify({error:'invalid_or_private_url'})); }
  const [robots, llmsR, page] = await Promise.all([
    grab(url.origin + '/robots.txt'), grab(url.origin + '/llms.txt'), grab(url.href)]);
  // 404 robots.txt = no restrictions (RFC 9309); 404 llms.txt = absent, verified.
  const robotsText = robots===null ? null : (robots.notFound ? '' : robots.text);
  const llms = llmsR===null ? null : (llmsR.notFound ? false : llmsR.text.length>0);
  const html = page===null || page.notFound ? null : page.text;
  let sitemapOk=null;
  const sm=(robotsText||'').match(/^sitemap:\s*(\S+)/im);
  if(sm){ try{ const r=await grab(sm[1]); sitemapOk=!!(r&&!r.notFound); }catch{ sitemapOk=false; } }
  const result = evaluate({ url:url.href, robotsText, llms, html, sitemapOk,
    status: page?.status, headers: page?.headers, finalUrl: page?.finalUrl });
  result.evidence = { robots: robots!==null, llms: llmsR!==null, html: html!==null, via:'server' };
  result.eeat = eeatFromEvidence(result, html);
  const lang = new URL(req.url,'http://localhost').searchParams.get('lang')==='pt'?'pt':'en';
  result.explain = explain(result, result.eeat, lang);
  res.statusCode=200; return res.end(JSON.stringify(result));
}
