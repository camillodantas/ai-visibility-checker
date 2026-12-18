import assert from 'node:assert/strict';
import {evidencePack,revenueLadder} from './evidence-core.js';
let n=0; const t=(name,fn)=>{fn();n++;console.log('ok',name)};
t('missing proof stays missing',()=>{const p=evidencePack({});assert.equal(p.gates.real_user,false);assert.ok(p.missing.includes('peer_2_2_1'))});
t('only consented users count',()=>{const p=evidencePack({users:[{name:'A',quote:'x',consent:false},{name:'B',quote:'y',consent:true}]});assert.equal(p.counts.consented_users,1);assert.equal(p.gates.real_user,true)});
t('peer gate needs give+receive+ship',()=>{const p=evidencePack({metrics:{peer_given:2},peers:[{project:'a',note:'n'},{project:'b',note:'m'}],ships:[{version:'v3',change:'fix',from_peer_feedback:true}]});assert.equal(p.gates.peer_2_2_1,true)});
t('first dollar only received money',()=>{assert.equal(evidencePack({metrics:{received_usd:0}}).gates.first_dollar,false);assert.equal(evidencePack({metrics:{received_usd:49}}).gates.first_dollar,true)});
t('ladder free to high ticket',()=>{const l=revenueLadder();assert.equal(l[0].price_usd,0);assert.ok(l.at(-1).price_usd>l[1].price_usd)});
console.log(`${n} evidence tests green`);
