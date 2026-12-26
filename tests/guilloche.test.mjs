import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {engrave,mountGuilloche} from '../public/guilloche.mjs';
import {folioMetrics} from '../public/folio-layout.mjs';

const metal=[210,209,207],night=[17,18,20];
const light=rgb=>rgb.reduce((sum,c,i)=>sum+[.2126,.7152,.0722][i]*(c<=10?c/3294.6:((c/255+.055)/1.055)**2.4),0);
const widths=[320,375,390,430,640,768,790,791,844,940,1024,1280,1424,1440,1920,2560];

test('Horizon starts at the top, fades at the sides and leaves legible platinum text',()=>{
 for(const w of widths){
  const h=w<=790?410:286,top=64;
  const image={width:w,height:h,data:new Uint8ClampedArray(w*h*4)};
  for(const _ of engrave(image,w,h,metal,top)){}
  let max=0,underText=0,peakRow=0;
  const reach=h*.64*(w<=790?.86:1);
  const alpha=(x,y)=>image.data[4*(y*w+x)+3];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const a=alpha(x,y);
   if(a>max){max=a;peakRow=y}
   if(y>=top)underText=Math.max(underText,a);
   if(y>=reach&&a)assert.fail('Gravur außerhalb des Bogens');
  }
  assert(max>=130&&max<=147&&peakRow<h*.05,String(w));
  assert(alpha(0,0)<max*.8&&alpha(w-1,0)<max*.8);
  assert(underText>0);
  const worst=night.map((c,i)=>Math.ceil(c+(metal[i]-c)*underText/255));
  assert((light(metal)+.05)/(light(worst)+.05)>=4.5);
 }
});

test('Engraving cannot take focus or obscure interactions and is omitted in forced colours',()=>{
 const css=readFileSync(new URL('../public/ivory-noir.css',import.meta.url),'utf8');
 assert.match(css,/canvas\.wbm-engraving\s*\{[^}]*pointer-events:none/);
 assert.match(css,/@media\(forced-colors:active\)\s*\{\s*canvas\.wbm-engraving,body>footer::before \{display:none\}/);
 assert.match(css,/body>footer::before\s*\{[^}]*micro-quartz\.svg[^}]*opacity:\.28/);
 assert.doesNotThrow(()=>mountGuilloche(null,AbortSignal.abort()));
});

test('Available width fits list and grid at phone, landscape, tablet, desktop and 200% type sizes',()=>{
 for(const w of widths)for(const mode of ['catalog','list'])for(const scale of [1,1.25,2]){
  const content=w-2*Math.max(20,Math.min(.04*w,96));
  const size=mode==='list'?Math.min(content,1120*scale):content;
  const {columns,gap,base,expanded}=folioMetrics(size,mode,scale);
  assert(Math.abs(columns*base+(columns-1)*gap-size)<.0001);
  assert(expanded<=content&&base>0);
  if(mode==='list'||size/scale<560)assert.equal(columns,1);
 }
});
