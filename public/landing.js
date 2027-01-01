if(location.hash==='#uhren')location.replace('/boutique'+location.search+'#uhren');
const menu=document.querySelector('#menu'),nav=document.querySelector('#mobile-nav');
function toggle(open){
 nav.hidden=!open;
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',document.documentElement.lang==='en'?'Menu':'Menü');
}
menu.onclick=()=>toggle(nav.hidden);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){toggle(false);menu.focus()}});
for(const button of document.querySelectorAll('[data-lang]'))button.onclick=()=>{
 const url=new URL(location.href);
 url.searchParams.set('lang',button.dataset.lang);
 location.assign(url);
};
const stage=document.querySelector('.spot-stage');
if(stage){
 const images=[...stage.children],copies=document.querySelectorAll('.spot-copy'),buttons=[...document.querySelectorAll('.spot-pick')];
 let active=0,start,swiped=false;
 function select(index){
  const button=buttons.find(b=>Number(b.dataset.index)===index);
  if(!button)return;
  button.dataset.index=String(active);
  button.firstElementChild.src=images[active].src;
  button.firstElementChild.alt=images[active].alt;
  active=index;
  images.forEach((img,i)=>{
   img.classList.toggle('is-active',i===active);
   img.setAttribute('aria-hidden',String(i!==active));
   copies[i].classList.toggle('is-active',i===active);
  });
  stage.href=document.querySelector('.spot-detail').href=images[index].dataset.url;
  document.querySelector('.spot-count').textContent=(index+1)+' / '+images.length;
 }
 const move=d=>select((active+d+images.length)%images.length);
 buttons.forEach(b=>b.onclick=()=>select(Number(b.dataset.index)));
 stage.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}};
 stage.onpointerdown=e=>{swiped=false;start=[e.clientX,e.clientY]};
 stage.onpointercancel=()=>{start=null};
 stage.onpointerup=e=>{
  if(!start)return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];
  start=null;
  if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy)){swiped=true;move(dx<0?1:-1)}
 };
 stage.onclick=e=>{if(swiped&&e.detail)e.preventDefault()};
}
