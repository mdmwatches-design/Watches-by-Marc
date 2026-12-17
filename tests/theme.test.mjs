import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const css=readFileSync(new URL('../public/heritage-tokens.css',import.meta.url),'utf8');
const tokens=Object.fromEntries([...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(m=>[m[1],m[2].trim()]));
function color(name){const v=tokens[name];assert(v,`Missing token ${name}`);return v.startsWith('var(')?color(v.slice(4,-1)):v}
function luminance(hex){const rgb=hex.slice(1).match(/../g).map(n=>parseInt(n,16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722}
function contrast(a,b){const values=[luminance(color(a)),luminance(color(b))].sort((a,b)=>b-a);return (values[0]+.05)/(values[1]+.05)}
test('Midnight Ink semantic text pairs satisfy normal-text AA contrast',()=>{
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
test('Mineral catalogue keeps text, controls and copper indicators legible on both light surfaces',()=>{
 for(const bg of ['--color-surface-boutique','--color-folio-surface']){
  for(const fg of ['--color-catalog-ink','--color-catalog-muted']) assert(contrast(fg,bg)>=4.5,fg+' on '+bg);
  for(const fg of ['--color-control-border','--color-accent']) assert(contrast(fg,bg)>=3,fg+' on '+bg);
 }
 assert.equal(color('--color-surface-discovery'),color('--color-folio-surface'));
 assert.equal(color('--color-surface-arrivals'),color('--color-surface-boutique'));
 assert(contrast('--color-catalog-ink','--color-catalog-line')>=4.5);
 assert(contrast('--color-page','--color-photo-dark')>=4.5);
});
test('About intro keeps light text and copper legible on Midnight Ink',()=>{
 for (const fg of ['--color-page','--color-on-dark-muted','--color-heading-accent-on-dark']) {
  assert(contrast(fg,'--color-brand')>=4.5,fg);
 }
 const sheet=readFileSync(new URL('../public/about-tapisserie.css',import.meta.url),'utf8');
 assert.match(sheet,/\.mdm-about > \.mdm-about-intro\s*\{[^}]*--motif-stone:var\(--color-brand\)[^}]*micro-ink\.svg/);
 const geometry=name=>[...readFileSync(new URL('../public/ornaments/micro-'+name+'.svg',import.meta.url),'utf8').matchAll(/\bd="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(geometry('ink').length,4);
 assert.deepEqual(geometry('ink'),geometry('stone'));
 assert.deepEqual(geometry('quartz'),geometry('stone'));
});

test('Quartz header and footer retain readable type and copper accents',()=>{
 for(const bg of ['--color-header-background','--color-footer-background']){
  assert.equal(color(bg),'#49433F');
  for(const fg of ['--color-header-text','--color-page','--color-heading-accent-on-dark','--color-on-dark-muted'])
   assert(contrast(fg,bg)>=4.5,fg+' on '+bg);
 }
 assert.equal(color('--color-brand'),'#192A33');
 assert.equal(color('--color-surface-boutique'),'#E9ECEB');
 const header=readFileSync(new URL('../public/about-tapisserie.css',import.meta.url),'utf8');
 const footer=readFileSync(new URL('../public/ivory-noir.css',import.meta.url),'utf8');
 assert.match(header,/header\.tapisserie-header\s*\{[^}]*--motif-stone:var\(--color-header-background\)[^}]*micro-quartz\.svg/);
 assert.match(footer,/body>footer\s*\{[^}]*background:var\(--color-footer-background\)[^}]*--color-focus:var\(--color-page\)/);
});
