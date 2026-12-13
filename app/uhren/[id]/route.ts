// Keep all previously shared product addresses working.
import {renderSite} from '../../site-response';
export const dynamic='force-dynamic';
export async function GET(req:Request,{params}:{params:Promise<{id:string}>}){return renderSite(req,'product',(await params).id)}
