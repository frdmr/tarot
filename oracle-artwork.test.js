import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('42 unique artwork records correspond to the approved roster',()=>{
const rows=JSON.parse(fs.readFileSync('oracle-artwork-manifest.json','utf8'));
const research=JSON.parse(fs.readFileSync('oracle-research.json','utf8'));
assert.equal(rows.length,42);
assert.equal(new Set(rows.map(r=>r.sourceName)).size,42);
assert.deepEqual(rows.map(r=>r.id).sort(),research.cards.map(c=>c.id).sort());
for(const r of rows)assert.equal(r.assetPath,'assets/oracle/threshold/'+r.id+'.webp');
});
import {oracleGallery} from './oracle-gallery.js';
test('all gallery cards have distinct valid WebP files',()=>{
 assert.equal(oracleGallery.length,42);
 const hashes=new Set();
 for(const c of oracleGallery){const data=fs.readFileSync(c.artwork.path);assert.equal(data.subarray(0,4).toString(),'RIFF');assert.equal(data.subarray(8,12).toString(),'WEBP');assert.ok(data.length>10000);hashes.add(data.toString('base64'))}
 assert.equal(hashes.size,42);
});

