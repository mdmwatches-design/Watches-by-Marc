import test from 'node:test';import assert from 'node:assert/strict';import {arrivals,brandsFor,readFilters,filterQuery,catalogSelection,emptyFilters,productName,stockEntries,discoveryOptions} from '../public/catalog-data.mjs';
const products=Array.from({length:25},(_,i)=>({id:'p'+String(i).padStart(2,'0'),brand:['Omega','Tudor','Cartier','Seiko','Rolex'][i%5],model:'Modell '+i,condition:i%2?'nos':'pre',status:i===24?'sold':'available',movement:i%2?'Quarz':'Automatik',size:i%2?'36 mm':'40 mm',caseMaterial:'Stahl',strapMaterial:'Leder',scope:'Box und Papiere',year:'2020',conditionDetail:'Sehr gut',price:(1000+i*100)+' €',publishedAt:new Date(Date.UTC(2026,0,i+1)).toISOString()}));
test('new arrivals uses real first-publication dates, limits four, excludes sold',()=>{assert.deepEqual(arrivals(products).map(e=>e.id),['p23','p22','p21','p20']);assert.equal(arrivals(products.slice(0,2)).length,2);assert.equal(arrivals([]).length,0)});
test('legacy products have stable fallback and do not displace dated arrivals',()=>{const old=[{id:'b',createdAtEstimated:true},{id:'a',createdAtEstimated:true}];assert.deepEqual(arrivals(old).map(e=>e.id),['a','b']);assert.deepEqual(arrivals([...old,products[0]]).map(e=>e.id),['p00','a','b'])});
test('brands derive from products, merge case variants and support priorities',()=>{const b=brandsFor([...products,{brand:' OMEGA '}],[{brand:'Tudor',priority:0}]);assert.equal(b[0].name,'Tudor');assert.equal(b.find(x=>x.name==='Omega').count,6);assert.equal(b.length,5);assert.equal(brandsFor([{id:'none'}]).length,0)});
test('combined multi-filters and URL roundtrip are lossless',()=>{const f=readFilters('?brand=Omega&brand=Tudor&movement=Automatik&size=40+mm&min=1100&max=3000&sort=price-desc&status=available');assert.deepEqual(readFilters(filterQuery(f)),f);assert.deepEqual(catalogSelection(products,f).map(x=>x.id),['p20','p16','p10','p06']);assert.equal(catalogSelection(products,readFilters('?brand=Unbekannt')).length,0);assert.equal(readFilters('?min=garbage&sort=bad').min,'')});
test('recommendation sort, data immutability and identity never invent a model',()=>{const before=JSON.stringify(products);const result=catalogSelection([{...products[0],featuredOrder:5},{...products[1],featuredOrder:0}],{...emptyFilters(),sort:'recommended'});assert.equal(result[0].id,'p01');assert.equal(JSON.stringify(products),before);assert.equal(productName({title:'Ein leiser Klassiker'}),'Modellangabe folgt');assert.equal(productName({brand:'Omega',model:'Seamaster'}),'Omega Seamaster')});
test('search combines terms, references and filters and survives URL roundtrip',()=>{const data=[{...products[0],reference:'ABC-123'},{...products[1],reference:'XYZ'}];const f=readFilters('?q=omega%20abc-123&movement=Automatik');assert.equal(catalogSelection(data,f).length,1);assert.deepEqual(readFilters('?'+filterQuery(f)),f);f.movement=['Quarz'];assert.equal(catalogSelection(data,f).length,0);f.q='<script>';assert.equal(catalogSelection(data,f).length,0);});

test('discovery excludes empty conditions and facets, and merges brand spelling variants',()=>{
 const data=stockEntries([{...products[0],brand:'Omega'},{...products[0],id:'second',brand:' OMEGA '},{...products[1],published:false},{...products[2],status:'sold'}]);
 const before=JSON.stringify(data),options=discoveryOptions(data);
 assert.deepEqual(options.conditions.map(o=>o.value),['all','pre']);assert.equal(options.facets.brand.length,1);assert.equal(options.facets.brand[0].count,2);
 assert.equal(JSON.stringify(data),before);assert.equal(stockEntries(products).length,24);
 assert.deepEqual(brandsFor([{brand:'Sold brand',status:'sold'},{brand:'Draft brand',published:false},{brand:'Reserved brand',status:'reserved'}],[{brand:'Missing priority brand',priority:0}]).map(b=>b.name),['Reserved brand']);
});
test('discovery responds to search and other facets without hiding same-facet alternatives',()=>{
 const data=products.slice(0,4);const f=readFilters('?brand=Omega');const options=discoveryOptions(data,f);
 assert.equal(options.facets.brand.length,4);assert.deepEqual(options.facets.movement.map(o=>o.value),['Automatik']);assert.deepEqual(options.conditions.map(o=>o.value),['all','pre']);
 assert.deepEqual(discoveryOptions(data,readFilters('?q=Tudor')).conditions.map(o=>o.value),['all','nos']);
 assert.deepEqual(discoveryOptions([...data,{...products[1],id:'new',brand:'New brand'}]).facets.brand.map(o=>o.value).includes('New brand'),true);
});
test('stale selections stay removable without broadening the result and empty stock is safe',()=>{
 const f=readFilters('?brand=Missing&condition=nos'),options=discoveryOptions([products[0]],f);
 assert.equal(catalogSelection([products[0]],f).length,0);assert.deepEqual(options.facets.brand,[{value:'Missing',count:0,selected:true}]);assert.equal(options.conditions.find(o=>o.value==='nos').count,0);
 const empty=discoveryOptions([]);assert.equal(empty.conditions.length,1);assert.ok(Object.values(empty.facets).every(v=>!v.length));assert.equal(empty.hasPrice,false);assert.deepEqual(brandsFor([]),[]);
});
