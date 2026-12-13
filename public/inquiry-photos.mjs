export const PHOTO_LIMITS={count:6,fileBytes:4*1024*1024,totalBytes:10*1024*1024};
export const PHOTO_TYPES=['image/jpeg','image/png','image/webp'];
export function photoSelectionError(files){
 if(files.length>PHOTO_LIMITS.count)return 'Bitte höchstens 6 Fotos auswählen.';
 if(files.some(f=>!PHOTO_TYPES.includes(f.type)))return 'Bitte JPG, PNG oder WebP verwenden. HEIC-Fotos bitte zuvor als JPG exportieren.';
 if(files.some(f=>!f.size||f.size>PHOTO_LIMITS.fileBytes))return 'Jedes Foto muss zwischen 1 Byte und 4 MB groß sein.';
 if(files.reduce((sum,f)=>sum+f.size,0)>PHOTO_LIMITS.totalBytes)return 'Die Fotos dürfen zusammen höchstens 10 MB groß sein.';
 return '';
}
export function validatePhotoPayload(photos,type){
 if(!Array.isArray(photos)||photos.length>PHOTO_LIMITS.count)throw new Error('Bitte höchstens 6 Fotos auswählen.');
 if(type!=='sell'&&photos.length)throw new Error('Fotoanhänge sind nur bei Verkaufsangeboten möglich.');
 let total=0;
 return photos.map((p,i)=>{
  if(!p||typeof p.content!=='string'||typeof p.name!=='string'||p.name.length>250||!PHOTO_TYPES.includes(p.type))throw new Error('Ungültiger Fotoanhang. Bitte JPG, PNG oder WebP verwenden.');
  const s=p.content;if(!s.length||s.length>Math.ceil(PHOTO_LIMITS.fileBytes/3)*4||s.length%4||!/^[A-Za-z0-9+/]+={0,2}$/.test(s))throw new Error('Ein Foto ist ungültig oder größer als 4 MB.');
  const size=s.length/4*3-(s.endsWith('==')?2:s.endsWith('=')?1:0);total+=size;
  if(size>PHOTO_LIMITS.fileBytes||total>PHOTO_LIMITS.totalBytes)throw new Error('Die Fotos dürfen je 4 MB und zusammen 10 MB nicht überschreiten.');
  const head=atob(s.slice(0,Math.min(s.length,32))),bytes=[...head].map(c=>c.charCodeAt(0));
  const valid=p.type==='image/jpeg'?bytes[0]===255&&bytes[1]===216&&bytes[2]===255:p.type==='image/png'?[137,80,78,71,13,10,26,10].every((n,j)=>bytes[j]===n):head.startsWith('RIFF')&&head.slice(8,12)==='WEBP';
  if(!valid)throw new Error('Eine Datei entspricht nicht dem angegebenen Bildformat. Bitte ein gültiges Foto auswählen.');
  const ext={'image/jpeg':'jpg','image/png':'png','image/webp':'webp'}[p.type];
  const stem=p.name.replace(/\.[^.]*$/,'').normalize('NFKD').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,70)||'Uhrenfoto';
  return {filename:`${i+1}-${stem}.${ext}`,content:s};
 });
}
