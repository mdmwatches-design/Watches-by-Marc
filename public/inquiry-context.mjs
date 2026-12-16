import {portrait} from './collection-data.mjs';
import {productName,productPath,STATUS} from './catalog-data.mjs';
import {formatPrice} from './watch-entry-helpers.mjs';
// Resolve only public products; user-supplied names never establish identity.
export function inquiryProduct(watches,id){
 const e=(watches||[]).find(e=>e.id===id&&e.published!==false);
 if(!e)return null;
 return {id:e.id,name:productName(e),brand:e.brand||'',model:e.model||'',reference:e.reference||'',status:portrait(e)?'Modellporträt':STATUS[e.status]||'',price:portrait(e)?'':formatPrice(e),path:productPath(e),demo:!!e.demo};
}
export function inquiryType(type,product){return product?'buy':type==='sell'?'sell':'buy'}
