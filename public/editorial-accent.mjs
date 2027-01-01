/* Editorial configuration, independent of CMS storage. Exact phrases only;
   unmatched/edited headings keep their original, unaccented wording.
   Set an entry to [] to disable; keep DE and EN selections together. */
export const HEADING_ACCENTS = Object.freeze({
 heroTitle:['Charakters.','character.'],
 aboutTitle:['Zeit','time'],
 aboutStoryTitle:['Geschichte.','story.'],
 aboutSelectionTitle:['Auswahl.','selection.'],
 aboutMotivationTitle:['Motivation.','motivation.'],
 journalTitle:['ask'],
 landingHero:['Charakter.','character.'],
 landingArrivals:['Neu','New'],
 aboutBrand:['Marc'],
});
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function accentHeading(text,key,configuration=HEADING_ACCENTS){
 const value=String(text??'');
 const candidates=configuration[key]||[];
 for(const phrase of candidates){
  if(!phrase)continue;
  const at=value.indexOf(phrase);if(at<0)continue;
  // Avoid matching fragments within unrelated words.
  const before=value[at-1],after=value[at+phrase.length];
  if(before&&/[\p{L}\p{N}]/u.test(before)||after&&/[\p{L}\p{N}]/u.test(after))continue;
  return esc(value.slice(0,at))+'<span class="editorial-accent">'+esc(phrase)+'</span>'+esc(value.slice(at+phrase.length));
 }
 return esc(value);
}
