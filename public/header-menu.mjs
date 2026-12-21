// Without JavaScript all links remain in normal flow.
export function mountHeaderMenu(header) {
 const button=header?.querySelector('.menu-toggle');
 if(!button)return;
 const nav=header.querySelector('#primary-navigation');
 const small=window.matchMedia('(max-width: 940px)');
 const expanded=()=>button.getAttribute('aria-expanded')==='true';
 function setOpen(open) {
  button.setAttribute('aria-expanded',String(open));
  header.classList.toggle('menu-open',open);
 }
 function resize() {
  const moveFocus=small.matches&&nav.contains(document.activeElement);
  setOpen(false);
  if(moveFocus)button.focus();
  else if(!small.matches&&document.activeElement===button)nav.querySelector('a')?.focus();
 }
 button.addEventListener('click',()=>setOpen(!expanded()));
 header.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&expanded()){
   event.preventDefault();
   setOpen(false);
   button.focus();
  }
 });
 document.addEventListener('pointerdown',event=>{
  if(expanded()&&!header.contains(event.target))setOpen(false);
 });
 document.addEventListener('focusin',event=>{
  if(expanded()&&!header.contains(event.target))setOpen(false);
 });
 header.addEventListener('click',event=>{if(event.target.closest('a'))setOpen(false)});
 window.addEventListener('pageshow',resize);
 small.addEventListener('change',resize);
 button.hidden=false;
 header.classList.add('menu-ready');
 resize();
}
