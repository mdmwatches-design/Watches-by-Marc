// A source URL alone is not evidence of permission. Approval is bound to the exact image URL.
export function approvedArticleCover(entry){
 const p=entry.images?.[0],r=entry.editorialImageRights;
 if(!p?.url||!r?.verified||r.imageURL!==p.url||!r.evidence?.trim()||!['own','licensed','public-domain','permission','original'].includes(r.kind))return null;
 if(r.kind!=='own'&&r.kind!=='original'&&!/^https:\/\/[^\s<>"']+$/i.test(r.sourceURL||'')&&r.kind!=='permission')return null;
 if(r.creditRequired&&!r.credit?.trim())return null;
 return {...p,credit:r.credit?.trim()||'',sourceURL:/^https:\/\/[^\s<>"']+$/i.test(r.sourceURL||'')?r.sourceURL:'',creditRequired:r.creditRequired};
}
export function articleCover(entry){
 const approved=approvedArticleCover(entry);if(approved)return approved;
 const topic=[entry.category,entry.title,entry.id].join(' ').toLowerCase();
 const motif=/komplikation|complication|mechanik/.test(topic)?'mechanics':/guide|einsteiger|erste luxus|beginner/.test(topic)?'guide':'essay';
 return {url:'/editorial/'+motif+'.webp',alt:'',fit:'cover',originalIllustration:true};
}

// Do not expose unapproved pictures or the internal evidence in visitor page data.
export function visitorArticle(entry){
 const cover=approvedArticleCover(entry);
 return {...entry,images:cover?[entry.images[0]]:[],journalBlocks:(entry.journalBlocks||[]).filter(b=>b.type!=='image'&&b.type!=='image_pair'),editorialImageRights:cover?{...entry.editorialImageRights,evidence:'documented'}:undefined};
}
