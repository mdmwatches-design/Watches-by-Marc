import {photoFrame,photoSources} from './photo-presentation.mjs';
// Only use derivatives on a host which already supports resizing. Local R2 originals
// remain untouched: no fictitious /media?width= URL or unconfigured image service.
export function cardImageSources(src){
 try{
  const url=new URL(src);
  if(url.protocol!=='https:'||url.hostname!=='images.unsplash.com'||url.searchParams.has('h'))return null;
  const variant=width=>{const next=new URL(url);next.searchParams.set('w',String(width));next.searchParams.set('auto','format');next.searchParams.set('q','85');return next.href};
  return {srcset:[320,480,720,960,1200].map(w=>`${variant(w)} ${w}w`).join(', '),sizes:'(max-width: 640px) 90vw, (max-width: 1100px) 48vw, 32vw'};
 }catch{return null}
}
export function cardImageAttributes(src,escape){const data=typeof src==='object'?(photoSources(src,'(max-width: 700px) 100vw, (max-width: 1100px) 48vw, 32vw')||cardImageSources(src.src||src.url)):cardImageSources(src);return data?`srcset="${escape(data.srcset)}" sizes="${escape(data.sizes)}"`:''}

export function cardPhotoFrame(photo){const {fit,position,scale}=photoFrame(photo,'card');return {fit,position,scale}}
