'use client';
import { type MouseEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';
import { Menu, Moon, Sun, X } from 'lucide-react';

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
  { href: site.blog || '/#blog', label: 'Blog' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  };
  const handleLogoClick = (e: MouseEvent<HTMLAnchorElement>) => {
    setOpen(false);
    if (
      pathname === '/' &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey &&
      e.button === 0
    ) {
      if (!window.location.hash && !window.location.search) {
        e.preventDefault();
      }
      window.scrollTo({ top: 0 });
    }
  };
  return (
    <header className="sticky top-3 z-50 mx-auto max-w-6xl px-4 sm:px-5">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-2 focus:z-50 focus:rounded-xl focus:bg-brand focus:px-3.5 focus:py-2 focus:font-semibold focus:text-navy">Skip to content</a>
      <div className="flex h-16 items-center justify-between rounded-2xl border border-line/80 bg-surface/80 px-3.5 shadow-[0_8px_30px_rgba(5,35,62,0.06)] backdrop-blur-xl sm:px-4 dark:shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
        <Link href="/" className="flex items-center gap-3 rounded-xl py-1 pr-2 font-display text-lg font-bold tracking-tight transition-colors hover:text-hover" onClick={handleLogoClick}>
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-line/70 bg-white shadow-xs"><Image src="/logo.png" alt="" width={224} height={234} className="h-6 w-auto" /></span>
          {site.brand}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-fg">{l.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#contact" className="btn btn-primary !min-h-10 !rounded-xl !px-4 text-sm hidden lg:inline-flex">
            Contact
          </Link>
          <button type="button" onClick={toggleTheme} aria-label="Toggle dark and light theme" className="btn btn-ghost !min-h-10 !w-10 !rounded-xl !p-0">
            <Sun className="hidden dark:block" size={18} aria-hidden /><Moon className="dark:hidden" size={18} aria-hidden />
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'} className="btn btn-ghost !min-h-10 !w-10 !rounded-xl !p-0 lg:hidden">
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mt-2 rounded-2xl border border-line/80 bg-surface/95 p-3 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="grid gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="rounded-xl px-3.5 py-3 text-base font-medium text-fg transition-colors hover:bg-surface-2 hover:text-hover">{l.label}</Link>
            ))}
          </div>
          <Link href="/#contact" onClick={() => setOpen(false)} className="btn btn-primary mt-2 w-full !rounded-xl">
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
