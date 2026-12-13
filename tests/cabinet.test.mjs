import test from 'node:test';import assert from 'node:assert/strict';
import {anniversary,visibleEra,berlinDay,nextBerlinMidnight,watchCabinetClock,cabinetEntries,matchesCabinet,validRelease} from '../public/cabinet-data.mjs';
import {cabinetSection,cabinetPortrait} from '../public/cabinet-template.mjs';
const entry={id:'w',cabinet:true,published:true,eraCategory:'Zeitgenössisch',datePrecision:'day',releaseDate:'2026-03-15',independentWatchmaking:true};
const day=s=>new Date(s+'T12:00:00Z');
test('calendar-year inclusive deadline and Independent Watchmaking remain correct',()=>{for(const [d,expected] of [['2026-10-10','Neuheiten'],['2027-03-15','Neuheiten'],['2027-03-16','Zeitgenössisch']]){assert.equal(visibleEra(entry,day(d)),expected);assert.equal(matchesCabinet(entry,'Independent Watchmaking',day(d)),true)}assert.equal(entry.eraCategory,'Zeitgenössisch')});
test('leap anniversary, missing, imprecise, invalid and future releases',()=>{
 assert.equal(anniversary('2024-02-29'),'2025-02-28');const leap={...entry,releaseDate:'2024-02-29'};assert.equal(visibleEra(leap,day('2025-02-28')),'Neuheiten');assert.equal(visibleEra(leap,day('2025-03-01')),'Zeitgenössisch');
 for(const patch of [{releaseDate:''},{releaseDate:'2026-02-30'},{releaseDate:'not-date'},{releaseDate:'2028-01-01'},{datePrecision:'month'},{datePrecision:'year'},{datePrecision:'unknown'}])assert.equal(visibleEra({...entry,...patch},day('2026-10-10')),'Zeitgenössisch');assert.equal(validRelease('2025-02-29'),false);
 assert.equal(visibleEra({...entry,eraCategory:'Vintage',releaseDate:'1969-01-01'},day('2026-10-10')),'Vintage');
});
test('Berlin midnight refreshes an open page and cleans its timer',()=>{
 let now=new Date('2027-03-15T22:59:59Z'),callback,timer=0,cancelled=0,changes=[];
 const clock=watchCabinetClock(date=>changes.push(visibleEra(entry,date)),{now:()=>now,schedule:(fn,ms)=>{callback=fn;timer=ms;return 1},cancel:()=>cancelled++});assert.equal(timer,1020);now=new Date('2027-03-15T23:00:00.020Z');callback();assert.deepEqual(changes,['Zeitgenössisch']);clock.refresh();assert.equal(changes.length,1);clock.destroy();assert.ok(cancelled>0);
 assert.equal(berlinDay(new Date('2026-10-10T22:30:00Z')),'2026-10-11');assert.equal(nextBerlinMidnight(new Date('2026-03-29T00:00:00Z')),Date.parse('2026-03-29T22:00:00Z'));
});
test('30 unique entries filter without mutation, preserving old collectibles',()=>{
 const entries=Array.from({length:30},(_,i)=>({...entry,id:'w'+String(i).padStart(2,'0'),eraCategory:['Vintage','Neo-Vintage','Zeitgenössisch'][i%3],independentWatchmaking:i%2===0}));const legacy={id:'camera',category:'Fotografie',published:true};const before=JSON.stringify(entries);assert.equal(cabinetEntries([...entries,legacy,{...entry,id:'draft',published:false}]).length,30);assert.equal(entries.filter(e=>matchesCabinet(e,'Vintage')).length,10);assert.equal(entries.filter(e=>matchesCabinet(e,'Independent Watchmaking')).length,15);assert.equal(JSON.stringify(entries),before);
 const html=cabinetSection(entries,{now:day('2026-10-10')});assert.equal((html.match(/class="cabinet-card"/g)||[]).length,30);assert.ok(!html.includes('data-cabinet-id="camera"'));assert.match(cabinetSection([]),/Hier warten noch besondere Entdeckungen/);
});
test('portrait uses existing content, exact photos and only explicitly linked live offers',()=>{
 const e={...entry,brand:'Test',model:'Modell',text:'Eigener Text.',images:[{url:'/media/original',alt:'Original',fit:'contain'}],relatedProductIds:['live','sold'],relatedArticleIds:[]};const html=cabinetPortrait(e,{watches:[{id:'live',published:true,status:'available',model:'Aktuell'},{id:'sold',published:true,status:'sold'}],articles:[]});assert.match(html,/Eigener Text/);assert.match(html,/\/media\/original/);assert.match(html,/\/boutique\/live/);assert.ok(!html.includes('/boutique/sold'));assert.ok(!html.includes('€'));assert.ok(!html.includes('Preis'));
});
