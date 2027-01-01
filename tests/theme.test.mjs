import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const css=readFileSync(new URL('../public/heritage-tokens.css',import.meta.url),'utf8');
const tokens=Object.fromEntries([...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(m=>[m[1],m[2].trim()]));
function color(name){const v=tokens[name];assert(v,`Missing token ${name}`);return v.startsWith('var(')?color(v.slice(4,-1)):v}
function luminance(hex){const rgb=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722}
function contrast(a,b){const values=[luminance(color(a)),luminance(color(b))].sort((a,b)=>b-a);return (values[0]+.05)/(values[1]+.05)}
test('Frankfurt semantic text pairs satisfy normal-text AA contrast',()=>{
 for(const fg of ['--color-brand','--color-muted','--color-accent-text'])for(const bg of ['--color-page','--color-card','--color-stone'])assert(contrast(fg,bg)>=4.5,`${fg} on ${bg}`);
 for(const bg of ['--color-brand','--color-hover'])for(const fg of ['--color-page','--color-on-dark-muted'])assert(contrast(fg,bg)>=4.5,`${fg} on ${bg}`);
 for(const status of ['error','success','warning'])assert(contrast(`--color-${status}`,`--color-${status}-surface`)>=4.5,status);
});
test('Control boundaries and light/dark focus meet 3:1 surface contrast',()=>{
 for(const bg of ['--color-card','--color-page','--color-stone'])assert(contrast('--color-control-border',bg)>=3);
 assert(contrast('--color-border-on-dark','--color-brand')>=3);
});
test('Public styles no longer reference the old palette or undefined color roles',()=>{
 const files=readdirSync(new URL('../public/',import.meta.url),{recursive:true}).filter(p=>p.endsWith('.css'));
 const sheets=files.map(p=>readFileSync(new URL('../public/'+p,import.meta.url),'utf8')).join('\n');
 assert(!/--(?:palette-(?:oxblood|ivory|bordeaux|brass)|color-(?:ivory|burgundy|champagne))\b/.test(sheets));
 const defined=new Set([...sheets.matchAll(/(--(?:color|palette)-[\w-]+)\s*:/g)].map(m=>m[1]));
 for(const [,name] of sheets.matchAll(/var\((--(?:color|palette)-[\w-]+)\)/g))assert(defined.has(name),name);
});
test('Paper catalogue keeps text, controls and platinum indicators legible on both light surfaces',()=>{
 for(const bg of ['--color-surface-boutique','--color-folio-surface']){
  for(const fg of ['--color-catalog-ink','--color-catalog-muted']) assert(contrast(fg,bg)>=4.5,fg+' on '+bg);
  for(const fg of ['--color-control-border','--color-accent']) assert(contrast(fg,bg)>=3,fg+' on '+bg);
 }
 assert.equal(color('--color-surface-discovery'),color('--color-folio-surface'));
 assert.equal(color('--color-surface-arrivals'),color('--color-surface-boutique'));
 assert(contrast('--color-catalog-ink','--color-catalog-line')>=4.5);
 assert(contrast('--color-page','--color-photo-dark')>=4.5);
});
test('About intro keeps ink and graphite legible on mineral grey',()=>{
 for (const fg of ['--color-brand','--color-muted','--color-accent-text']) {
  assert(contrast(fg,'--color-stone')>=4.5,fg);
 }
 const sheet=readFileSync(new URL('../public/about-tapisserie.css',import.meta.url),'utf8');
 assert.match(sheet,/\.mdm-about > \.mdm-about-intro\s*\{[^}]*--motif-stone:var\(--color-stone\)[^}]*micro-stone\.svg/);
 const geometry=name=>[...readFileSync(new URL('../public/ornaments/micro-'+name+'.svg',import.meta.url),'utf8').matchAll(/\bd="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(geometry('ink').length,4);
 assert.deepEqual(geometry('ink'),geometry('stone'));
 assert.deepEqual(geometry('quartz'),geometry('stone'));
});

test('Frankfurt header and footer retain readable type and platinum accents',()=>{
 for(const bg of ['--color-header-background','--color-footer-background']){
  assert.equal(color(bg),'#111214');
  for(const fg of ['--color-header-text','--color-page','--color-heading-accent-on-dark','--color-on-dark-muted'])
   assert(contrast(fg,bg)>=4.5,fg+' on '+bg);
 }
 assert.equal(color('--color-brand'),'#242323');
 assert.equal(color('--color-surface-boutique'),'#F7F6F2');
 const header=readFileSync(new URL('../public/about-tapisserie.css',import.meta.url),'utf8');
 const footer=readFileSync(new URL('../public/ivory-noir.css',import.meta.url),'utf8');
 assert.match(header,/body > header\.tapisserie-header\s*\{[^}]*background:var\(--color-header-background\)/);
 assert.doesNotMatch(header,/micro-quartz\.svg|header\.tapisserie-header::before/);
 const studio=readFileSync(new URL('../public/header-studio.css',import.meta.url),'utf8');
 assert.match(studio,/studio-tapisserie\.webp/);
 assert.match(footer,/body>footer\s*\{[^}]*background:var\(--color-footer-background\)[^}]*--color-focus:var\(--color-page\)/);
});

test('Public theme uses the approved colours for reading, catalogue, forms and controls',()=>{
 const expected={
  '--color-page':'#F7F6F2','--color-stone':'#E7E9E8','--color-folio-surface':'#FDFCF9',
  '--color-catalog-ink':'#242323','--color-catalog-muted':'#595650','--color-catalog-line':'#D3D0C9',
  '--color-accent':'#55565B','--color-heading-accent-on-dark':'#D2D1CF','--color-control-border':'#7E776F',
  '--color-surface-selected':'#E7E9E8','--color-on-action':'#FDFCF9','--color-hover':'#393A3E',
  '--color-header-text':'#F9F6EF','--color-on-dark-muted':'#E7E6DB'
 };
 for(const [role,value] of Object.entries(expected))assert.equal(color(role),value,role);
 assert(contrast('--color-catalog-muted','--color-folio-surface')>=4.5);
 assert(contrast('--color-on-action','--color-action-primary')>=4.5);
 assert(contrast('--color-on-action','--color-hover')>=4.5);
});

test('Disabled inquiry action keeps a readable label independently of the global disabled colour',()=>{
 const sheet=readFileSync(new URL('../public/inquiries.css',import.meta.url),'utf8');
 assert.match(sheet,/\.inquiry-submit:disabled\s*\{[^}]*background:var\(--color-stone\);color:var\(--color-muted\);opacity:1;/);
 assert(contrast('--color-muted','--color-stone')>=4.5);
});

test('Headerstudio responsive layout uses the selected geometry and a contrast-protecting veil',()=>{
 const studio=readFileSync(new URL('../public/header-studio.css',import.meta.url),'utf8');
 assert.match(studio,/--studio-height:253px;\s*--studio-gutter:5%;\s*--studio-gap:19px/);
 assert.match(studio,/--studio-height:220px;--studio-gap:16px/);
 assert.match(studio,/--studio-height:192px;--studio-padding:24px;--studio-gap:13px/);
 assert.match(studio,/--studio-strength:\.58;--studio-veil:72%/);
 assert.match(studio,/--studio-strength:\.27;--studio-veil:45%/);
 assert.match(studio,/--studio-strength:\.55;--studio-veil:54%/);
 assert.match(studio,/\.mdm-about>\.mdm-about-intro\s*\{[^}]*--studio-strength:\.55[^}]*grid-template-columns:minmax\(0,1fr\)/);
 assert.match(studio,/\.rr-mast\s*\{[^}]*grid-template-columns:minmax\(0,68fr\) minmax\(0,32fr\)/);
 assert.match(studio,/@media\(max-width:950px\)[\s\S]*?\.rr-mast\s*\{[^}]*grid-template-columns:minmax\(0,1fr\)/);
 assert.match(studio,/linear-gradient\(90deg,color-mix\(in srgb,var\(--studio-tone\) var\(--studio-veil\),transparent\),transparent 80%\)/);
 // Across the horizontal field, bound the deepest possible dark or light
 // texture pixel at the centre of its radial mask (other rows are weaker).
 const rgb=hex=>hex.slice(1).match(/../g).map(n=>parseInt(n,16));
 const hex=values=>'#'+values.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
 for(const [bg,fg,strength,veil,focus,spread,screen,min] of [
  ['#F9F6EF','#242323',.58,.72,.36,.54,false,4.5],
  ['#242323','#F9F6EF',.27,.45,.48,.54,true,4.5],
  ['#242323','#D2D1CF',.27,.45,.48,.54,true,3],
  ['#111214','#E7E6DB',.55,.54,.89,.55,true,4.5],
  ['#111214','#D2D1CF',.55,.54,.89,.55,true,3],
 ]){
  let alpha=0;
  for(let i=0;i<=1000;i++){
   const x=i/1000,mask=Math.min(1,Math.max(0,(1-Math.abs(x-focus)/spread)/(focus===.89?.92:.94)));
   alpha=Math.max(alpha,strength*mask*(1-veil*Math.max(0,1-x/.8)));
  }
  const extreme=hex(rgb(bg).map(v=>focus===.89?v+(165-v)*alpha:screen?v+(255-v)*alpha:v*(1-alpha)));
  const [lo,hi]=[luminance(fg),luminance(extreme)].sort((a,b)=>a-b);
  assert((hi+.05)/(lo+.05)>=min,`${fg} on ${extreme}`);
 }
});
