// Profile of one concentric band. Successive bands are half a tooth apart.
function cutRadius(r,turn,nx,ny,pitch){
 const head=Math.min(1,Math.max(0,(r-1.6)/7));
 const bow=.42*head;
 let row=Math.floor(r+.5);
 const sector=turn*64+.5*row+.13;
 let u=2*(sector-Math.round(sector));
 let d=row+.155-bow*u*u-r;
 if(d<0){
  u+=u>0?-1:1;
  d=row+1.155-bow*u*u-r;
 }
 const side=Math.abs(u),width=1+bow*(1-2*side);
 const t=Math.max(0,d/width);
 const grazing=Math.abs(.55*nx-.835*ny);
 const facet=nx*.72-ny*.32;
 const specular=1-Math.min(1,Math.abs(u-.20*facet));
 const glint=specular*specular;
 const edge=.555+.13*(1-2*side)+.058*facet+.062*u*nx;
 const aa=Math.min(.32,.68/(pitch*width));
 const highlight=Math.min(1,Math.max(0,.5+(edge-t)/aa));
 const shear=Math.abs(u-.16*facet);
 const bevel=Math.max(0,1-shear*6);
 const shine=.305+.55*grazing*grazing+.56*glint+.085*facet+.095*bevel;
 const lip=Math.max(0,1-t*15);
 const shadow=.032+.092*(1-grazing)+.08*glint;
 const lit=shine*(.98-.14*t-.20*side*side)+.31*lip;
 return Math.min(1,shadow+(lit-shadow)*highlight);
}

// Frankfurter Zeit · Horizont. One arc from above. Its centre sits outside the page.
const horizon={alpha:.576,scale:.87,reach:.64,softness:59,along:.49,inset:-.24};
function ease(a,b,value){
 const t=Math.max(0,Math.min(1,(value-a)/(b-a)));
 return t*t*(3-2*t);
}

// Yield in small bands so the journal, catalogue and menu stay responsive while engraving.
export function* engrave(image,width,height,rgb,firstLine=height*2){
 const p=horizon,narrow=width<=790;
 const sx=image.width/width,sy=image.height/height;
 const size=Math.max(narrow?5.25:7.8,Math.min(narrow?8.1:18,width*(narrow?.015:.0097)))*p.scale;
 const pitch=size*Math.min(sx,sy);
 const extent=height*p.reach*(narrow?.86:1);
 const centreX=width*p.along,centreY=height*p.inset;
 const pixels=image.data;
 const falloff=Float32Array.from({length:1025},(_,i)=>
  255*p.alpha*Math.pow(1-ease(0,1,i/1024),.38+p.softness*.023));
 const protectX=Float32Array.from({length:image.width},(_,i)=>{
  const x=(i+.5)/image.width;
  return narrow?ease(.05,.21,x)*(1-ease(.79,.95,x)):
   Math.max(ease(.055,.16,x)*(1-ease(.36,.485,x)),ease(.42,.54,x)*(1-ease(.88,.965,x)));
 });
 for(let row=0;row<Math.min(image.height,Math.ceil(extent*sy));row++){
  const y=(row+.5)/sy,dy=y-centreY,v=y/height;
  const protectY=narrow?ease(.04,.115,v)*(1-ease(.84,.966,v)):ease(.05,.206,v)*(1-ease(.782,.954,v));
  // Cap the brightest facet under actual text, including at large font sizes.
  const ceiling=1-.60*ease(firstLine*.48,firstLine,y);
  const a=y/extent;
  for(let col=0,i=row*image.width*4;col<image.width;col++,i+=4){
   const dx=(col+.5)/sx-centreX,b=dx/(extent*2.12);
   const t=Math.sqrt(a*a+b*b);
   if(t>=1)continue;
   const alpha=falloff[Math.round(t*1024)]*Math.min(ceiling,1-.77*protectX[col]*protectY);
   if(alpha<.5)continue;
   const dist=Math.sqrt(dx*dx+dy*dy);
   const value=cutRadius(dist/size,Math.atan2(dy,dx)/(Math.PI*2),dx/dist,dy/dist,pitch);
   pixels[i]=rgb[0];pixels[i+1]=rgb[1];pixels[i+2]=rgb[2];pixels[i+3]=value*alpha;
  }
  if(row%8===7)yield;
 }
}

export function mountGuilloche(host,signal){
 if(signal.aborted)return;
 const media=window.matchMedia('(forced-colors: active)');
 const canvas=document.createElement('canvas');
 canvas.className='wbm-engraving';
 canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext?.('2d');
 if(!ctx)return;
 const first=host.querySelector('.tiny,.rr-mast h1');
 host.insertBefore(canvas,host.lastElementChild);
 let frame,timer,last='',visible=!window.IntersectionObserver;
 function cancel(){clearTimeout(timer);cancelAnimationFrame(frame)}
 function draw(){
  if(!visible||signal.aborted||media.matches)return;
  const w=host.clientWidth,h=host.clientHeight;
  if(!w||!h)return;
  const scale=Math.min(2,Math.max(1.5,window.devicePixelRatio||1),4096/Math.max(w,h),Math.sqrt(2600000/(w*h)));
  const x=Math.max(1,Math.round(w*scale)),y=Math.max(1,Math.round(h*scale));
  const top=Math.max(1,(first?.getBoundingClientRect().top??h)-host.getBoundingClientRect().top);
  const signature=[x,y,w,h,top].join('/');
  if(signature===last)return;
  const color=getComputedStyle(host).getPropertyValue('--color-heading-accent-on-dark').trim();
  const rgb=color.match(/[a-f\d]{2}/gi)?.map(n=>parseInt(n,16))??[210,209,207];
  const image=ctx.createImageData(x,y);
  const bands=engrave(image,w,h,rgb,top);
  function paint(){
   const until=performance.now()+5;
   do {
    if(bands.next().done){
     canvas.width=x;canvas.height=y;
     ctx.putImageData(image,0,0);
     last=signature;
     return;
    }
   }while(performance.now()<until);
   frame=requestAnimationFrame(paint);
  }
  paint();
 }
 function queue(){
  cancel();
  if(visible&&!media.matches)timer=setTimeout(()=>{frame=requestAnimationFrame(draw)},last?120:0);
 }
 const resize=window.ResizeObserver?new ResizeObserver(queue):null;
 resize?.observe(host);
 if(!resize)window.addEventListener('resize',queue,{signal});
 const visibility=window.IntersectionObserver?new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  queue();
 },{rootMargin:'360px'}):null;
 visibility?.observe(host);
 media.addEventListener?.('change',queue,{signal});
 signal.addEventListener('abort',()=>{
  cancel();visibility?.disconnect();resize?.disconnect();canvas.remove();
 },{once:true});
 queue();
}
