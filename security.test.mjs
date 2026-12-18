import assert from 'node:assert';import {evaluate,botAllowed,parseRobots} from './checker-core.js';
import {answerQuestion} from './explain-core.js';
let n=0;const t=(name,fn)=>{fn();n++;console.log('ok',name)};
t('all unknown is not A/100',()=>{const r=evaluate({url:'https://x.com/',robotsText:null,llms:null,html:null});assert(r.scores.overall===null);assert(r.grade==='?')});
t('robots glob linear no ReDoS',()=>{const g=parseRobots(Array(50).fill('User-agent: GPTBot\nDisallow: /*a*a*a*a*a*a*a*a*a*a*b').join('\n'));const s=Date.now();botAllowed(g,'GPTBot','/'+'a'.repeat(120));assert(Date.now()-s<1000)});
t('explainer unknown bots honest',()=>{const r=evaluate({url:'https://x.com/',robotsText:null,llms:null,html:null});assert(answerQuestion(r,null,'which bots blocked?').includes('unknown'))});
t('credentials/query redacted',()=>{const r=evaluate({url:'https://user:pass@x.com/p?token=secret',robotsText:'',llms:true,html:'<html></html>'});assert(!r.url.includes('pass')&&!r.url.includes('secret'))});
console.log(n+' security tests passed');
