// Normalize legacy display copy without changing IDs, asset paths or URLs.
const protectedKeys = new Set(['id','slug','url','src','href','email','contactEmail','inquiryEmail','filename','fileName','key','type','productId','articleId','watchId','imageId','createdAt','updatedAt','publishedAt']);
export function renameBrandText(value) {
 return value.replace(/Maison de Marc/gi, match => match === match.toUpperCase() ? 'WATCHES BY MARC' : 'Watches by Marc').replace(/\bMdM\b/g,'Watches by Marc').replace(/Atelier Zeit/g,'Watches by Marc');
}
export function normalizeBrand(content) {
 function walk(value,key='') {
  if(protectedKeys.has(key)||/URL$|Email$/.test(key)) return value;
  if(typeof value==='string') return renameBrandText(value);
  if(Array.isArray(value)) return value.map(item=>walk(item));
  if(value&&typeof value==='object') return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,walk(v,k)]));
  return value;
 }
 const next=walk(content);
 const copy=next.settings?.pageCopy;
 if(copy && (copy.logoFirstLine?.trim().toUpperCase()==='MAISON' || copy.logoSecondLine?.trim().toUpperCase()==='DE MARC')) {
  copy.logoFirstLine='WATCHES';copy.logoSecondLine='BY MARC';
  if(copy.logoDescriptor?.trim().toUpperCase()==='WATCHES') copy.logoDescriptor='';
 }
 return next;
}
