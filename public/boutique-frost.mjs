export function paint(im,scale,x,y,angle,light,d){
 const {width:w,height:h,data:p}=im,{sin,cos,floor,PI}=Math;
 const a=angle*PI/180,c=cos(a),s=sin(a),l=light*PI/180-a,k=100/(d*scale),cx=w*x/100,cy=h*y/100;
 function noise(i){let z=Math.imul(i^12345,0x45d9f3b);z=Math.imul(z^(z>>>16),0x45d9f3b);return ((z^(z>>>16))>>>0)/4294967296-.5}
 const lc=cos(l),ls=sin(l);
 function frost(x,y){
  const ix=floor(x),iy=floor(y),id=ix+iy*9277;
  const fx=x-ix,fy=y-iy;
  return (noise(id)*(1-fx)+noise(id+1)*fx)*(1-fy)+(noise(id+9277)*(1-fx)+noise(id+9278)*fx)*fy;
 }
 for(let j=0,b=0;j<h;j++)for(let i=0;i<w;i++,b+=4){
 const dx=(i-cx)*k,dy=(j-cy)*k,u=dx*c+dy*s,v=dy*c-dx*s;
 let z=0;
 const ax=u*.72,ay=v*.72;
 const relief=frost(ax+.57*lc,ay+.57*ls)-frost(ax-.57*lc,ay-.57*ls);
 const glint=frost(ax*.64+13,ay*.64-27);
 z=.10+.14*cos((u*lc+v*ls)*.011)+.69*relief+.53*frost(ax*1.83,ay*1.83)+.23*frost(ax*.36,ay*.36)+.18*noise(b);
 if(glint>.31&&relief>.1)z+=.64;
 const n=Math.max(0,Math.min(1,.49+z*.66+.085*noise(b)));
 const grey=Math.round(n*207);
 p[b]=grey;p[b+1]=grey;p[b+2]=Math.max(0,grey-2);p[b+3]=255;
 }
}

if(typeof document!=='undefined'){
 const canvas=document.querySelector('.frost-heading canvas');
 const ctx=canvas?.getContext('2d');
 if(ctx&&!matchMedia('(forced-colors: active)').matches){
  let timer;
  function render(){
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(!w||!h)return;
   const d=Math.min(2,Math.max(1.25,devicePixelRatio),Math.sqrt(2400000/(w*h)));
   const width=Math.round(w*d),height=Math.round(h*d);
   if(canvas.width===width&&canvas.height===height)return;
   const image=ctx.createImageData(width,height);
   // Scale, horizontal and vertical grain origin, direction, light, density.
   paint(image,89,40,100,0,80,d);
   canvas.width=width;canvas.height=height;ctx.putImageData(image,0,0);
  }
  render();
  if(window.ResizeObserver)new ResizeObserver(()=>{clearTimeout(timer);timer=setTimeout(render,140)}).observe(canvas);
 }
}
