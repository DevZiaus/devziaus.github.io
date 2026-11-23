import type { Metadata } from 'next';
import { Bricolage_Grotesque, Hanken_Grotesk } from 'next/font/google';
import Link from 'next/link';
import Header from '@/components/Header';
import BackToTop from '@/components/BackToTop';
import CurrentYear from '@/components/CurrentYear';
import { site } from '@/data/site';
import './globals.css';

const display = Bricolage_Grotesque({
    subsets: ['latin'],
    variable: '--font-bricolage',
    display: 'swap',
});
const body = Hanken_Grotesk({
    subsets: ['latin'],
    variable: '--font-hanken',
    display: 'swap',
});

export const metadata: Metadata = {
    metadataBase: new URL('https://devziaus.tech'),
    title: 'DevZiaus (Md Ziaus Samad) | Full-stack engineer',
    description:
        'Full-stack engineer and Google Certified Associate Cloud Engineer. I design, build and ship web apps and backends that last.',
    openGraph: {
        title: 'DevZiaus',
        description: site.tagline,
        url: 'https://devziaus.tech',
        type: 'website',
    },
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang='en'
            suppressHydrationWarning
            className={`${display.variable} ${body.variable}`}
        >
            <head>
                <meta name='color-scheme' content='light dark' />
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body className='antialiased'>
                <Header />
                <main id='main' tabIndex={-1} className='focus:outline-none'>
                    {children}
                </main>
                <footer className='border-t border-line bg-surface/60'>
                    <div className='mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between'>
                        <div>
                            <p className='font-display text-base font-bold text-fg'>
                                {site.brand}
                            </p>
                            <p className='mt-1'>{site.tagline}</p>
                        </div>
                        <nav
                            aria-label='Legal and social'
                            className='flex flex-wrap items-center gap-x-6 gap-y-2'
                        >
                            <Link
                                href='/privacy-policy'
                                className='transition-colors hover:text-hover'
                            >
                                Privacy Policy
                            </Link>
                            <Link
                                href='/data-deletion'
                                className='transition-colors hover:text-hover'
                            >
                                Data Deletion
                            </Link>
                            <a
                                href={site.github}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='transition-colors hover:text-hover'
                            >
                                GitHub
                            </a>
                            <a
                                href={site.linkedin}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='transition-colors hover:text-hover'
                            >
                                LinkedIn
                            </a>
                        </nav>
                        <p className='text-muted'>
                            &copy; <CurrentYear initialYear={new Date().getFullYear()} /> {site.name}
                        </p>
                    </div>
                </footer>
                <BackToTop />
            </body>
        </html>
    );
}
