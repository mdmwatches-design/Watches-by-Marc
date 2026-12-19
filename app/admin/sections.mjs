import {siteCopy} from '../../public/site-copy.mjs';
import {translationSources} from '../../public/i18n/core.mjs';
import {newest} from '../../public/catalog-data.mjs';
import {newestArticles} from '../../public/journal-data.mjs';

// Whitelist by rendered page. Older fields stay in the document, never in the menu.
export const pages={
 overview:'Übersicht',hero:'Startseite',watches:'Boutique',articles:'If you would ask me',
 about:'About',inquiries:'Anfragen',settings:'Kopf & Fuß',media:'Mediathek',translations:'Englisch'
};
export const copyKeys={
 global:['logoFirstLine','logoSecondLine','logoDescriptor','headerNote','navBoutique','navJournal','navAbout','navInquiries'],
 hero:[1,2,3].flatMap(n=>['Title','Text','Action'].map(k=>'heroSlide'+n+k)).concat(['heroPhotoLabel','heroPhotoTitle','heroAction','stripOne','stripTwo','stripThree']),
 boutique:['boutiqueDiscovery','boutiqueSearch','boutiquePlaceholder','boutiqueEmpty','boutiqueTitle'],
 journal:['journalKicker','journalTitle','journalIntro','journalRead','journalSearch','journalPlaceholder','journalEmpty','journalNoResults'],
 about:['aboutKicker','aboutPageTitle','aboutLink','aboutStoryTitle','aboutMotivationTitle','aboutMotivationText','aboutSelectionTitle','aboutSelectionText','contactAction'],
 faq:['faqTitle','faqIntro'],
 inquiries:['inquiryTitle','inquiryIntro','inquiryProcess','inquiryPrivacyNote','inquiryPrivacyURL'],
 footer:[]
};
export function activeTranslations({settings,watches,articles}){
 const copy=siteCopy(settings);
 const pageCopy=Object.fromEntries(Object.values(copyKeys).flat().filter(k=>k!=='inquiryPrivacyURL').map(k=>[k,copy[k]]));
 const {aboutTitle,aboutText,watchNote,footerNote,faqItems,heroImage,heroImages}=settings;
 return translationSources({settings:{aboutTitle,aboutText,watchNote,footerNote,faqItems,heroImage,heroImages,pageCopy},watches,articles});
}
export function orderedEntries(group,entries){
 return group==='articles'?newestArticles(entries):newest(entries);
}
export function previewLink(section,saved){
 if(section==='articles')return saved?'/journal/'+encodeURIComponent(saved.slug||saved.id)+'?preview=1':'/journal?preview=1';
 if(section==='watches')return saved?.published?'/boutique/'+encodeURIComponent(saved.slug||saved.id)+'?preview=1':'/?preview=1#uhren';
 if(section==='about')return '/about?preview=1';
 if(section==='inquiries')return '/anfragen?preview=1';
 return section==='translations'?'/?preview=1&lang=en':'/?preview=1';
}
