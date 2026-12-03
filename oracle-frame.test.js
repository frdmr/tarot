import test from 'node:test';
import assert from 'node:assert/strict';
import {oracleCardFace} from './oracle-ui.js';
test('oracle face includes name and tradition and escapes metadata',()=>{
 const html=oracleCardFace({name:'Ma’at',tradition:'Ancient Egyptian religion',artwork:{path:'assets/oracle/threshold/maat.webp',alt:'Feather & scales'}});
 assert.match(html,/class="oracle-name">Ma’at/);
 assert.match(html,/class="oracle-tradition">Ancient Egyptian religion/);
 assert.match(html,/Feather &amp; scales/);
 assert.match(oracleCardFace({name:'<script>',tradition:'A & B',artwork:{path:'x',alt:'x'}}),/&lt;script&gt;/);
});
