import test from 'node:test';import assert from 'node:assert/strict';import {validate} from './validation.js';
test('trims title and sets defaults',()=>assert.deepEqual(validate({title:' Plan '}),{title:'Plan',description:'',priority:'Medium',status:'Todo'}));
for(const body of [{title:''},{title:42},{title:'x'.repeat(121)},{title:'x',priority:'Urgent'},{title:'x',status:'Other'},{title:'x',description:42},null])test('rejects '+JSON.stringify(body),()=>assert.throws(()=>validate(body)));
