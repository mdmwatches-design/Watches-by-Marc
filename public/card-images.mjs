import {photoFrame,photoSources} from './photo-presentation.mjs';
// Only use derivatives on a host which already supports resizing. Local R2 originals
// remain untouched: no fictitious /media?width= URL or unconfigured image service.
// Native auto-sizing uses the rendered card width for lazy images, including list mode.
const sizes='auto, (max-width: 652px) 94vw, (max-width: 1017px) 46vw, (max-width: 1695px) 31vw, 399px';
export function cardImageSources(src){
 try{
  const url=new URL(src);
  if(url.protocol!=='https:'||url.hostname!=='images.unsplash.com'||url.searchParams.has('h'))return null;
  const variant=width=>{const next=new URL(url);next.searchParams.set('w',String(width));next.searchParams.set('auto','format');next.searchParams.set('q','85');return next.href};
  return {srcset:[320,480,720,960,1200].map(w=>`${variant(w)} ${w}w`).join(', '),sizes};
 }catch{return null}
}
export function cardImageAttributes(src,escape){const data=typeof src==='object'?(photoSources(src,sizes)||cardImageSources(src.src||src.url)):cardImageSources(src);return data?`srcset="${escape(data.srcset)}" sizes="${escape(data.sizes)}"`:''}

export function cardPhotoFrame(photo){const {fit,position,scale}=photoFrame(photo,'card');return {fit,position,scale}}
