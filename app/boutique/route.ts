export const dynamic='force-dynamic';
// Keep old bookmarks, language, preview and filter parameters working.
export async function GET(req:Request){
 const target=new URL(req.url);target.pathname='/';target.hash='uhren';
 return Response.redirect(target,307);
}
