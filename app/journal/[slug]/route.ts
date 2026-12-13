import {renderSite} from '../../site-response';
export const dynamic='force-dynamic';
export async function GET(req:Request,{params}:{params:Promise<{slug:string}>}){return renderSite(req,'article',(await params).slug)}
