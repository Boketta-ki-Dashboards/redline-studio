import assert from 'node:assert/strict';
import {at,beatAt} from './src/grid.mjs';
for(let n=0;n<1000;n++){
 assert.equal(beatAt(at(n)),n);
 assert.equal(beatAt(at(n+1)-1),n);
 assert.ok(Math.abs(at(n)-3600*n/145)<=.5);
}
console.log('1000 Beats geprüft');
