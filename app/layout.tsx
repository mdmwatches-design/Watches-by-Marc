import type {Metadata} from 'next';
export const metadata:Metadata={title:'Watches by Marc — Verwaltung',robots:{index:false,follow:false},description:'Geschützter Redaktionsbereich für Uhren, Journal und Sammlung.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="de"><body style={{margin:0}}>{children}</body></html>}
