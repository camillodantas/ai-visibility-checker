import assert from 'node:assert';
import {sanitizeEvent,consentRecord} from './usage-core.js';
let n=0; const ok=(name,fn)=>{fn();n++;console.log('ok',name)};
ok('valid event sanitized no pii',()=>{const e=sanitizeEvent({event:'check_completed',grade:'A',score:100,source:'LinkedIn!',url:'https://x.com/a?email=a@b.c',email:'a@b.c'});assert.equal(e.source,'linkedin');assert.equal(e.host,null);assert.ok(!('email'in e))});
ok('unknown event rejected',()=>assert.equal(sanitizeEvent({event:'hack'}),null));
ok('score clamped',()=>assert.equal(sanitizeEvent({event:'page_view',score:999}).score,100));
ok('consent required',()=>assert.equal(consentRecord({name:'Ana',quote:'great'}),null));
ok('consented record kept',()=>{const r=consentRecord({name:'Ana',quote:'found blocked bot',consent:true,site:'https://ana.com'});assert.equal(r.consent,true);assert.equal(r.site,'https://ana.com/')});
console.log(n+' usage tests green');
