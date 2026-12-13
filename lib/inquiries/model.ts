import {inquiryProduct} from '../../public/inquiry-context.mjs';
import {z} from 'zod';
const line=z.string().trim().max(200).refine(v=>!/[\r\n]/.test(v));
export const inquirySchema=z.object({
 id:z.string().uuid(),type:z.enum(['buy','sell']),name:line.pipe(z.string().min(2)),email:z.string().trim().email().max(250),phone:line.default(''),
 productId:z.string().regex(/^[a-zA-Z0-9_-]{0,80}$/).default(''),watch:line.default(''),reference:line.default(''),year:line.default(''),condition:line.default(''),scope:line.default(''),
 price:z.string().trim().max(30).refine(v=>!v||/^\d{1,9}([,.]\d{1,2})?$/.test(v),'Bitte einen Betrag ohne Währungszeichen eingeben.').default(''),
 message:z.string().trim().max(6000).refine(v=>!v||v.length>=10).default(''),consent:z.literal(true),website:z.string().max(200).default('')
}).superRefine((v,ctx)=>{if(v.type==='sell'&&v.watch.length<2)ctx.addIssue({code:'custom',path:['watch'],message:'Bitte Marke und Modell angeben.'});if(v.type==='buy'&&!v.productId&&v.watch.length<2&&v.message.length<10)ctx.addIssue({code:'custom',path:['message'],message:'Bitte beschreibe kurz dein Anliegen.'});if(v.type==='sell'&&!v.condition)ctx.addIssue({code:'custom',path:['condition'],message:'Bitte den Zustand angeben.'})});
export type Inquiry=z.infer<typeof inquirySchema>;
export function inquiryEmail(data:Inquiry,product:ReturnType<typeof inquiryProduct>=null){
 const fields=[['Anliegen',data.type==='buy'?'Kaufinteresse':'Verkaufsangebot'],['Name',data.name],['E-Mail',data.email],['Telefon',data.phone],...(product?[['Produkt-ID (Bestand)',product.id],['Uhr (Bestand)',product.name],['Hersteller (Bestand)',product.brand],['Modell (Bestand)',product.model],['Referenz (Bestand)',product.reference],['Verfügbarkeit (Bestand)',product.status],['Preis (Bestand)',product.price],['Produktpfad',product.path],['Beispielinhalt',product.demo?'Ja – kein verbindliches Angebot':'']]:data.type==='buy'&&data.productId?[['Produktzuordnung','Nicht mehr vorhanden; als allgemeine Anfrage bearbeiten']]:[]),['Uhr / Marke / Modell (Angabe des Besuchers)',data.watch],['Referenz (Angabe des Besuchers)',data.reference],...(data.type==='sell'?[['Baujahr',data.year],['Zustand',data.condition],['Lieferumfang',data.scope],['Preisvorstellung',data.price?data.price+' EUR':'']]:[]),['Nachricht',data.message],['Einwilligung zur Bearbeitung und E-Mail-Weiterleitung','Ja'],['Anfragen-ID',data.id]];
 return {subject:`Watches by Marc · ${data.type==='buy'?'Kaufinteresse':'Verkaufsangebot'} · ${(product?.name||data.watch||'Allgemeine Anfrage').replace(/[\r\n]/g,' ')}`,text:fields.filter(([,value])=>value).map(([label,value])=>label+':\n'+value).join('\n\n'),reply_to:data.email};
}
