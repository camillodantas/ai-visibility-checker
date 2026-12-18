import assert from 'node:assert';import {aiPrompt,localExplain,sanitizeAiText} from './ai-core.js';
const r={url:'https://x.com',grade:'D',scores:{overall:58},confidence:90,checks:[{label:'robots GPTBot',state:false},{label:'llms',state:null}],fixFirst:['Allow GPTBot in robots.txt']};
assert.ok(aiPrompt(r).user.includes('Allow GPTBot'));console.log('ok prompt grounded');
assert.ok(localExplain(r).includes('58/100'));console.log('ok local fallback');
assert.ok(!localExplain(r).includes('guarantee'));console.log('ok no guarantee');
assert.equal(sanitizeAiText(' a\n b '),'a b');console.log('ok sanitize');
console.log('4 ai tests green');
