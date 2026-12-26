import {productName,productPath,watchOffer} from './catalog-data.mjs';
// Resolve only public products; user-supplied names never establish identity.
export function inquiryProduct(watches,id){
 const e=(watches||[]).find(e=>e.id===id&&e.published!==false);
 if(!e)return null;
 const offer=watchOffer(e);
 return {id:e.id,name:productName(e),brand:e.brand||'',model:e.model||'',reference:e.reference||'',status:offer.status,price:offer.price,path:productPath(e),demo:!!e.demo};
}
export function inquiryType(type,product){return product?'buy':type==='sell'?'sell':'buy'}
