import {newestArticles} from './journal-data.mjs';
export const JOURNAL_SECTIONS=['Design studies','Lets challenge','Referencepoints'];
export function journalSection(e){return JOURNAL_SECTIONS.includes(e.journalSection)?e.journalSection:JOURNAL_SECTIONS.includes(e.category)?e.category:''}
export function journalSelection(entries,section=''){return newestArticles(entries.filter(e=>e.published!==false&&(!section||journalSection(e)===section))).slice(0,4)}
