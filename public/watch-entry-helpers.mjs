// Suggestions aid entry only; selecting a model does not populate specifications.
export const WATCH_MODELS={Omega:['Seamaster','Seamaster Diver 300M','Speedmaster','Constellation','De Ville'],Rolex:['Submariner','Datejust','Day-Date','GMT-Master II','Explorer','Daytona','Oyster Perpetual'],Tudor:['Black Bay','Pelagos','Ranger'],Cartier:['Tank','Santos','Panthère','Ballon Bleu'],Seiko:['Prospex','Presage','King Seiko'],'Grand Seiko':[],Breitling:['Navitimer','Chronomat','Superocean'],IWC:['Portugieser','Portofino','Ingenieur','Pilot’s Watch'],Longines:['Conquest','HydroConquest','Spirit','Master Collection'],'TAG Heuer':['Carrera','Monaco','Aquaracer'],'Jaeger-LeCoultre':['Reverso','Master Control'], 'Patek Philippe':['Calatrava','Nautilus','Aquanaut'],'Audemars Piguet':['Royal Oak'],Zenith:['Chronomaster','Defy'],Oris:['Aquis','Divers Sixty-Five','Big Crown'],Nomos:['Tangente','Orion','Club'],Sinn:[],Junghans:['Max Bill','Meister'],Tissot:['PRX','Le Locle'],Hamilton:['Khaki Field','Jazzmaster']};
export function suggestions(watches,brand=''){const unique=values=>[...new Map(values.filter(Boolean).map(v=>[v.trim().toLocaleLowerCase('de'),v.trim()])).values()].sort((a,b)=>a.localeCompare(b,'de'));const key=brand.trim().toLocaleLowerCase('de');return {brands:unique([...Object.keys(WATCH_MODELS),...watches.map(w=>w.brand||'')]),models:unique([...Object.entries(WATCH_MODELS).filter(([b])=>b.toLocaleLowerCase('de')===key).flatMap(([,m])=>m),...watches.filter(w=>!key||(w.brand||'').trim().toLocaleLowerCase('de')===key).map(w=>w.model||'')])}}
export function unitNumber(value,unit){let s=String(value??'').trim().replace(unit==='€'?/\s*€\s*$/:/\s*mm\s*$/i,'').replace(/\s/g,'');if(!s)return '';if(unit==='€'&&/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(s))s=s.replace(/\./g,'');s=s.replace(',','.');return /^\d+(\.\d+)?$/.test(s)&&Number.isFinite(Number(s))?String(Number(s)):''}
export function formatUnit(value,unit){if(value==='')return '';const n=Number(value);if(!Number.isFinite(n)||n<0)return '';return unit==='€'?new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:2}).format(n):String(n).replace('.',',')+' mm'}

// Format legacy text and structured amounts consistently at every display site.
export function formatPrice(entry){
 const amount=entry.priceAmount;
 if(typeof amount==='number'&&Number.isFinite(amount)&&amount>=0)return formatUnit(amount,'€');
 const raw=String(entry.price??'').trim();
 const numeric=unitNumber(raw.replace(/\s*EUR\s*$/i,'€'),'€');
 return numeric!==''?formatUnit(numeric,'€'):raw||'Preis auf Anfrage';
}
