import {renderSite} from '../../site-response';
export const dynamic='force-dynamic';
export async function GET(req:Request,{params}:{params:Promise<{slug:string}>}){return renderSite(req,'product',(await params).slug)}
