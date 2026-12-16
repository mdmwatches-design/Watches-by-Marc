// Use layout pixels, not rounded clientWidth or transform-dependent screen coordinates.
export const slidePosition=(index,width)=>index*width;
export function nearestSlide(left,width,count){
 if(!(width>0)||count<1)return 0;
 return Math.max(0,Math.min(count-1,Math.round(left/width)));
}

// Do not hide neighbouring slides while the viewport is still between snap points.
export function atSlideRest(left,width,index){return width>0&&Math.abs(left-slidePosition(index,width))<=.5}

// Allow small fingertip drift. A native scroll can also occur with little pointer motion.
export function movedDuringPress(start,event,left){
 return Math.abs(left-start.left)>4||Math.hypot(event.clientX-start.x,event.clientY-start.y)>14;
}
