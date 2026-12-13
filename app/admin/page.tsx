/* Native document links are intentional: public pages are HTML route handlers. */
/* eslint-disable @next/next/no-html-link-for-pages */
import {getChatGPTUser,chatGPTSignInPath} from '../chatgpt-auth';
import {isAdmin} from '../../lib/cms/server';
import Admin from './ui';
import './admin.css';
export const dynamic='force-dynamic';
export default async function Page(){const user=await getChatGPTUser();if(!user)return <main className="auth-screen"><p className="eyebrow">WATCHES BY MARC / VERWALTUNG</p><h1>Deine Sammlung.<br/>Deine Geschichten.</h1><p>Melde dich mit deinem ChatGPT-Konto an, um Inhalte und Bilder zu verwalten.</p><a className="primary" href={chatGPTSignInPath('/admin')} target="_top">Mit ChatGPT anmelden →</a><a href="/">Zur Website</a></main>;if(!await isAdmin())return <main className="auth-screen"><h1>Dieser Bereich ist privat.</h1><p>Bitte melde dich mit dem Konto an, dem diese Website gehört.</p><a href="/signout-with-chatgpt?return_to=%2Fadmin" target="_top">Konto wechseln</a></main>;return <Admin/>}
