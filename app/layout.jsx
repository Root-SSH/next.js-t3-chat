import '../styles/globals.css';
import { Header } from 'components/header';
import { Footer } from 'components/footer';

export const metadata = {
    title: 'Frontier Red Team Sidekick v2.0',
    description: 'Ultra-Premium AI Red Teaming Companion UI'
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="h-full bg-slate-950 text-slate-100 dark selection:bg-cyan-500/30">
            <body className="flex flex-col min-h-screen font-sans bg-slate-950 text-slate-100 antialiased selection:bg-cyan-500/20">
                <Header />
                <main className="flex-grow flex flex-col">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
