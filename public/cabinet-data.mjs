export const CABINET_FILTERS=['Alle Zeitmesser','Vintage','Neo-Vintage','Zeitgenössisch','Neuheiten','Independent Watchmaking'];
export function validRelease(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return false;const d=new Date(value+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===value}
const berlinFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit'});
export function berlinDay(now=new Date()){const p=Object.fromEntries(berlinFormat.formatToParts(now).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`}
export function anniversary(date){if(!validRelease(date))return null;const [y,m,d]=date.split('-').map(Number),last=new Date(Date.UTC(y+1,m,0)).getUTCDate();return `${y+1}-${String(m).padStart(2,'0')}-${String(Math.min(d,last)).padStart(2,'0')}`}
export function visibleEra(entry,now=new Date()){
 const era=['Vintage','Neo-Vintage'].includes(entry.eraCategory)?entry.eraCategory:'Zeitgenössisch';
 // Historical eras are editorial assignments. New variants belong to contemporary.
 if(era!=='Zeitgenössisch')return era;
 const date=entry.releaseDate,today=berlinDay(now);
 return entry.datePrecision==='day'&&validRelease(date)&&date<=today&&today<=anniversary(date)?'Neuheiten':'Zeitgenössisch';
}
export function cabinetEntries(entries){return entries.filter(e=>e.cabinet===true&&e.published!==false).slice().sort((a,b)=>(a.featuredOrder??Infinity)-(b.featuredOrder??Infinity)||(Date.parse(a.createdAt)||0)-(Date.parse(b.createdAt)||0)||a.id.localeCompare(b.id))}
export function matchesCabinet(e,filter,now=new Date()){return filter==='Alle Zeitmesser'||(filter==='Independent Watchmaking'?!!e.independentWatchmaking:visibleEra(e,now)===filter)}
export function nextBerlinMidnight(now=new Date()){
 const day=berlinDay(now);let lo=+now,hi=lo+27*3600000;
 while(hi-lo>1){const mid=Math.floor((lo+hi)/2);if(berlinDay(new Date(mid))===day)lo=mid;else hi=mid}return hi;
}
export function watchCabinetClock(onChange,{now=()=>new Date(),schedule=setTimeout,cancel=clearTimeout}={}){
 let timer,stopped=false,day=berlinDay(now());function refresh(){if(stopped)return;cancel(timer);const current=now(),next=berlinDay(current);if(next!==day){day=next;onChange(current)}timer=schedule(refresh,Math.max(20,nextBerlinMidnight(current)-+current+20))}refresh();return {refresh,destroy(){stopped=true;cancel(timer)}};
}
