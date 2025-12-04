import './globals.css';
import { Playfair_Display, Inter } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-serif',
    display: 'swap',
});

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
    display: 'swap',
});

export const metadata = {
    title: 'The Valorian | Luxury Hotel West Hollywood',
    description: 'Experience quiet luxury in the heart of West Hollywood. The Valorian offers bespoke service, cinematic views, and an editorial lifestyle experience.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${playfair.variable} ${inter.variable}`} suppressHydrationWarning>
            <body className="bg-luxury-ivory text-luxury-black antialiased overflow-x-hidden" suppressHydrationWarning>
                <Navbar />
                <main className="min-h-screen">
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
