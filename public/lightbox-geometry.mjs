// Zoom is relative to the fitted photograph, never to a camera file's pixel count.
export function zoomSize(width,height,viewportWidth,viewportHeight){
 if(![width,height,viewportWidth,viewportHeight].every(n=>Number.isFinite(n)&&n>0))return null;
 const scale=Math.min(viewportWidth/width,viewportHeight/height);
 return {width:width*scale*2,height:height*scale*2};
}
export function panOffset(pointer,start,length,overflow){
 return Math.max(0,Math.min(1,(pointer-start)/Math.max(1,length)))*Math.max(0,overflow);
}

// Keep the clicked photographic detail under the pointer when changing scale.
export function zoomFocus(width,height,vw,vh,x=vw/2,y=vh/2){
 const size=zoomSize(width,height,vw,vh);if(!size)return null;
 const fitWidth=size.width/2,fitHeight=size.height/2;
 const offsetX=(vw-fitWidth)/2,offsetY=(vh-fitHeight)/2;
 if(x<offsetX||x>offsetX+fitWidth||y<offsetY||y>offsetY+fitHeight)return null;
 return {left:Math.max(0,Math.min(size.width-vw,(x-offsetX)*2-x)),top:Math.max(0,Math.min(size.height-vh,(y-offsetY)*2-y))};
}
