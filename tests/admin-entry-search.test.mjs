import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesAdminEntry} from '../public/admin-entry-search.mjs';
const watch={title:'Von der Leinwand',brand:'Omega',model:'Seamaster 300M',reference:'2531.80',category:'Taucheruhr',published:true};
test('admin finds products by model, brand and reference regardless of editorial title',()=>{
 for(const query of ['omega 300m','2531.80','LEINWAND',' Taucheruhr '])assert.equal(matchesAdminEntry(watch,query),true);
 assert.equal(matchesAdminEntry(watch,'Rolex'),false);
});
test('admin visibility filters combine with search and leave content unchanged',()=>{
 const before=JSON.stringify(watch);assert.equal(matchesAdminEntry(watch,'Omega','draft'),false);
 assert.equal(matchesAdminEntry(watch,'Omega','visible'),true);
 assert.equal(matchesAdminEntry({...watch,published:false},'Omega','draft'),true);
 assert.equal(JSON.stringify(watch),before);
});
test('admin tolerates missing optional fields and accents',()=>{
 assert.equal(matchesAdminEntry({title:'Mémoire'},'memoire'),true);
 assert.equal(matchesAdminEntry({},''),true);
 assert.equal(matchesAdminEntry({},'omega'),false);
});
