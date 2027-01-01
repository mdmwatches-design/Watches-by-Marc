import {renderSite} from './site-response';
export const dynamic='force-dynamic';
export async function GET(req:Request){const params=new URL(req.url).searchParams;return renderSite(req,Array.from(params.keys()).some(k=>!['preview','lang'].includes(k)&&!k.startsWith('utm_'))?'home':'landing')}
