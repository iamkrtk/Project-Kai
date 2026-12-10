import {modelRequest} from './core.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
test('model selection',()=>{assert.equal(modelRequest('local','hello',['local']).model,'local');assert.throws(()=>modelRequest('unknown','hello',['local']));});
