// Tab-scoped, short-lived drafts; no files, consent or hidden product IDs are stored.
export const DRAFT_TTL=30*60*1000;
export function draftKey(productId,preview=false){return 'mdm-inquiry-v1:'+String(productId||'general')+':'+(preview?'preview':'live')}
export function readDraft(storage,key,now=Date.now()){
 try{const value=JSON.parse(storage.getItem(key)||'null');if(!value||value.version!==1||!Number.isFinite(value.savedAt)||now-value.savedAt>DRAFT_TTL){storage.removeItem(key);return null}return value}catch{return null}
}
export function writeDraft(storage,key,value,now=Date.now()){
 try{storage.setItem(key,JSON.stringify({...value,version:1,savedAt:now}));return true}catch{return false}
}
