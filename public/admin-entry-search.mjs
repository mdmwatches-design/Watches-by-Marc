/** Search drafts without mutating the underlying content or its order. */
export function matchesAdminEntry(entry,query='',visibility='all') {
  if(visibility==='visible'&&!entry.published)return false;
  if(visibility==='draft'&&entry.published)return false;
  const normalize=value=>String(value??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('de');
  const haystack=[entry.title,entry.brand,entry.model,entry.reference,entry.category].map(normalize).join(' ');
  return normalize(query).trim().split(/\s+/).every(word=>haystack.includes(word));
}
