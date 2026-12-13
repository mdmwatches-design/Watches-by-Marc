'use client';
import {useRef,useState} from 'react';
import {PHOTO_CONTEXTS,photoFrame,variantPlan,fillsProductFrame} from '../../public/photo-presentation.mjs';
import type {Photo} from '../../lib/cms/model';
type Context=keyof typeof PHOTO_CONTEXTS;
export default function PhotoFramingEditor({photo,contexts,onChange}:{photo:Photo;contexts:Context[];onChange:(photo:Photo)=>void}){
 const [context,setContext]=useState<Context>(contexts[0]),[width,setWidth]=useState(390),[dimensions,setDimensions]=useState({width:0,height:0}),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const latest=useRef(photo);latest.current=photo;
 const frame=photoFrame(photo,context),ratio=PHOTO_CONTEXTS[context].ratio;
 const set=(patch:Partial<{fit:'contain'|'cover';x:number;y:number}>)=>onChange({...photo,framing:{...photo.framing,[context]:{fit:frame.fit as 'contain'|'cover',x:frame.x,y:frame.y,...patch}}});
 async function optimize(){setBusy(true);setMessage('Ansichtsdateien werden erstellt. Das Original bleibt erhalten.');let bitmap:ImageBitmap|null=null;
  try{const response=await fetch(photo.url);if(!response.ok)throw new Error('Das Original konnte nicht geladen werden.');const blob=await response.blob();bitmap=await createImageBitmap(blob);if(bitmap.width*bitmap.height>60000000)throw new Error('Dieses Bild ist für die Optimierung im Browser zu groß. Bitte eine kleinere Ansichtsdatei verwenden.');
   const variants:NonNullable<Photo['variants']>=[];
   for(const size of variantPlan(bitmap.width,bitmap.height)){const canvas=document.createElement('canvas');canvas.width=size.width;canvas.height=size.height;const ctx=canvas.getContext('2d');if(!ctx)throw new Error('Bildoptimierung wird von diesem Browser nicht unterstützt.');ctx.drawImage(bitmap,0,0,size.width,size.height);const output=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/webp',.88));if(!output||output.size>=blob.size*.9)continue;const result=await fetch('/api/admin/media',{method:'POST',headers:{'Content-Type':output.type,'X-File-Name':encodeURIComponent(`Ansicht-${size.width}.webp`)},body:output});const data=await result.json() as {url:string;error?:string};if(!result.ok)throw new Error(data.error||'Ansichtsdatei konnte nicht gespeichert werden.');variants.push({...size,url:data.url});}
   if(variants.length){onChange({...latest.current,variants});setMessage(`${variants.length} kleinere Ansichtsdateien erstellt. Bitte den Entwurf speichern. Original und Zoom bleiben unverändert.`)}else setMessage('Keine kleinere Datei sinnvoll: Auflösung und Dateigröße sind bereits ausreichend kompakt.');
  }catch(e){setMessage((e as Error).message)}finally{bitmap?.close();setBusy(false)}
 }
 return <div className="photo-framing"><fieldset disabled={busy}><legend>Bildausschnitt & Vorschau</legend><label className="field"><span>Ansichtsbereich</span><select value={context} onChange={e=>setContext(e.target.value as Context)}>{contexts.map(c=><option key={c} value={c}>{PHOTO_CONTEXTS[c].label}</option>)}</select></label>
 <div className="button-row" role="group" aria-label="Vorschaubreite">{[320,390,768].map(w=><button type="button" key={w} aria-pressed={width===w} onClick={()=>setWidth(w)}>{w} px</button>)}</div>
 <div className="photo-framing-preview" style={{width:Math.max(240,width-40),maxWidth:'100%',aspectRatio:String(ratio)}}><img src={photo.url} alt={'Ausschnitt: '+photo.alt} onLoad={e=>setDimensions({width:e.currentTarget.naturalWidth,height:e.currentTarget.naturalHeight})} style={{width:'100%',height:'100%',objectFit:frame.fit as 'cover'|'contain',objectPosition:frame.position}}/></div>
 {fillsProductFrame(context)?<p className="muted">Randfüllende Darstellung: Das Foto wird proportional zugeschnitten. Verschiebe den Ausschnitt mit den Reglern. Das vollständige Original bleibt in der Lightbox sichtbar.</p>:<label className="field"><span>Darstellung</span><select value={frame.fit} onChange={e=>set({fit:e.target.value as 'contain'|'cover'})}><option value="contain">Vollständiges Foto</option><option value="cover">Fläche ausfüllen · kontrollierter Zuschnitt</option></select></label>}
 <label className="field"><span>Horizontal · {frame.x} %</span><input type="range" min="0" max="100" value={frame.x} onChange={e=>set({x:Number(e.target.value)})}/></label>
 <label className="field"><span>Vertikal · {frame.y} %</span><input type="range" min="0" max="100" value={frame.y} onChange={e=>set({y:Number(e.target.value)})}/></label>
 <small>Der Ausschnitt gilt nur für diesen Ansichtsbereich. Das Original bleibt unverändert. Bei „Vollständiges Foto“ entstehen je nach Format freie Flächen; Fokusregler wirken nur dort, wo Spielraum besteht.</small>
 {dimensions.width>0&&<p className="muted">Original: {dimensions.width} × {dimensions.height} px.{frame.fit==='cover'&&Math.abs(dimensions.width/dimensions.height-ratio)>.1?' Das Seitenverhältnis weicht ab: Bitte prüfen, dass Zifferblatt und Gehäuse im Ausschnitt bleiben.':''}</p>}
 <a href={photo.url} target="_blank" rel="noopener noreferrer">Original vollständig ansehen</a><p className="muted">Helle Flächen können zum Original gehören. Sie werden nicht automatisch entfernt.</p>
 <button type="button" onClick={optimize}>{busy?'Optimierung läuft …':photo.variants?.length?'Ansichtsdateien neu erstellen':'Kleinere Ansichtsdateien erstellen'}</button><small>Optional für große Uploads: bis zu drei proportionale WebP-Dateien für Karten und Hero. Keine Motivänderung. Lightbox und Zoom verwenden das Original.</small>
 </fieldset><p role="status">{message}</p></div>;
}
