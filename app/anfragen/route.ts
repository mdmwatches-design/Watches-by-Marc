import {renderSite} from '../site-response';
export const dynamic='force-dynamic';
export async function GET(req:Request){return renderSite(req,'inquiries')}
