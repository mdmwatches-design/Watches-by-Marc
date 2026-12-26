// A non-destructive presentation layer. The URL always identifies the original.
export const PHOTO_CONTEXTS={hero:{label:'Hero · Desktop',ratio:16/9},heroMobile:{label:'Hero · Smartphone',ratio:390/450},card:{label:'Produktkarte · 1:1',ratio:1},detail:{label:'Detailgalerie · 4:5',ratio:4/5},journal:{label:'Journal · große Karte',ratio:3.6},journalSmall:{label:'Journal · kleine Karte',ratio:1.75},journalMobile:{label:'Journal · Smartphone',ratio:350/440},cabinet:{label:'Uhrenkabinett · 4:3',ratio:4/3}};
export const fillsProductFrame=context=>context==='card';
export function photoFrame(photo={},context='card'){
 const custom=photo.framing?.[context];
 const fallback=context==='detail'?'contain':context==='card'||context==='cabinet'?(photo.fit||'contain'):'cover';
 const x=custom?.x??(photo.position==='left'?0:photo.position==='right'?100:50);
 const y=custom?.y??(photo.position==='top'?0:photo.position==='bottom'?100:50);
 return {fit:fillsProductFrame(context)?'cover':custom?.fit||fallback,x,y,position:`${x}% ${y}%`,scale:1};
}
export function variantPlan(width,height){
 if(!Number.isFinite(width)||!Number.isFinite(height)||width<1||height<1)return [];
 return [640,1280,1920].filter(w=>w<width).map(w=>({width:w,height:Math.max(1,Math.round(height*w/width))}));
}
export function photoSources(photo={},sizes='(max-width: 700px) 100vw, 50vw'){
 const variants=(photo.variants||[]).filter(v=>/^\/media\/[a-f0-9-]+$/.test(v.url)&&v.width>0).sort((a,b)=>a.width-b.width);
 if(!variants.length)return null;
 return {src:variants.at(-1).url,srcset:variants.map(v=>`${v.url} ${v.width}w`).join(', '),sizes};
}
