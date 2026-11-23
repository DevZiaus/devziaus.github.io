import Image from 'next/image';
import {
    ArrowUpRight,
    Award,
    Cloud,
    Code2,
    Compass,
    Layers,
    Layout,
    Mail,
    MessageCircle,
    Quote,
    Server,
} from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import {
    credentials,
    posts,
    projects,
    services,
    site,
    stack,
    testimonials,
} from '@/data/site';

const wa = `https://wa.me/${site.whatsapp}`;
const mail = `mailto:${site.email}`;
const wrap = 'mx-auto max-w-6xl px-5';

const serviceIcons = [Layout, Server, Layers, Compass, Cloud];

const proofPoints = [
    { label: 'Full-Stack', value: 'React · Next.js · Node · SQL · MongoDB' },
    { label: 'B.Sc. CS', value: 'Cum Laude' },
    { label: 'Google Cloud', value: 'Associate Cloud Engineer' },
];

const dateFmt = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
});

function formatDate(iso: string) {
    const d = new Date(`${iso}T00:00:00Z`);
    return Number.isNaN(d.getTime()) ? iso : dateFmt.format(d);
}

function getInitials(name: string) {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Home() {
    return (
        <>
            <section className='relative overflow-x-clip'>
                <div
                    className='hero-backdrop pointer-events-none absolute inset-0 -z-10'
                    aria-hidden='true'
                />
                <div
                    className={`${wrap} grid items-center gap-12 py-14 md:grid-cols-[1.2fr_1fr] md:py-20 lg:py-24`}
                >
                    <div>
                        <p className='mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/90 px-4 py-1.5 text-sm font-medium shadow-xs'>
                            <span
                                className='relative flex h-2.5 w-2.5'
                                aria-hidden='true'
                            >
                                <span className='status-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75' />
                                <span className='relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500' />
                            </span>
                            {site.available}
                        </p>
                        <h1 className='hero-title font-display font-extrabold'>
                            Architecture first.{' '}
                            <span className='text-link'>
                                Software that lasts.
                            </span>
                        </h1>
                        <p className='mt-6 max-w-[54ch] text-lg text-muted sm:text-xl'>
                            I&apos;m {site.name}, a full-stack engineer from
                            Bangladesh. I design, build and ship web apps and
                            backends that hold up after launch.
                        </p>
                        <div className='mt-8 flex flex-wrap gap-3'>
                            <a href='#contact' className='btn btn-primary'>
                                <MessageCircle size={18} aria-hidden='true' />
                                Contact me
                            </a>
                            <a href='#projects' className='btn btn-ghost'>
                                See my work
                                <ArrowUpRight size={17} aria-hidden='true' />
                            </a>
                        </div>
                        <dl className='mt-10 grid gap-4 border-t border-line/80 pt-7 sm:grid-cols-3'>
                            {proofPoints.map((item) => (
                                <div key={item.label}>
                                    <dt className='text-xs font-bold uppercase tracking-[0.12em] text-link'>
                                        {item.label}
                                    </dt>
                                    <dd className='mt-1 text-sm font-medium text-fg'>
                                        {item.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <div className='relative mx-auto w-full max-w-sm lg:max-w-md'>
                        <div
                            className='pointer-events-none absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand/20 blur-2xl'
                            aria-hidden='true'
                        />
                        <div className='relative rounded-4xl border border-line/80 bg-surface p-2.5 shadow-2xl'>
                            <Image
                                src='/profile.jpg'
                                alt={`Portrait of ${site.name}`}
                                width={640}
                                height={640}
                                priority
                                className='aspect-square w-full rounded-[1.5rem] object-cover'
                            />
                            <div className='pointer-events-none absolute inset-x-5 bottom-5 flex items-center gap-2.5 rounded-2xl border border-line/80 bg-surface/90 px-3.5 py-2.5 shadow-lg backdrop-blur-md'>
                                <span className='grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/15 text-link'>
                                    <Code2 size={18} aria-hidden='true' />
                                </span>
                                <div className='min-w-0'>
                                    <p className='truncate font-display text-xs font-bold text-fg'>
                                        Full-Stack Engineer
                                    </p>
                                    <p className='truncate text-xs text-muted'>
                                        Frontend · Backend · System Architecture
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id='services'
                className='border-y border-line bg-surface-2/40 py-20'
            >
                <div className={wrap}>
                    <div className='max-w-2xl'>
                        <p className='eyebrow'>Services</p>
                        <h2 className='section-title mt-3 font-display font-bold'>
                            What I can build for you
                        </h2>
                        <p className='mt-3 text-muted'>
                            Every project starts with a clear plan, then simple,
                            scalable code.
                        </p>
                    </div>
                    <ul className='mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6'>
                        {services.map((s, i) => {
                            const Icon = serviceIcons[i % serviceIcons.length];
                            return (
                                <li
                                    key={s.title}
                                    className={`card-interactive reveal flex flex-col p-6 ${
                                        i < 2
                                            ? 'lg:col-span-3'
                                            : 'lg:col-span-2'
                                    }`}
                                >
                                    <div className='flex items-center justify-between gap-4'>
                                        <span className='grid h-11 w-11 place-items-center rounded-2xl bg-brand/12 text-link'>
                                            <Icon
                                                size={20}
                                                aria-hidden='true'
                                            />
                                        </span>
                                        <span className='font-display text-xs font-bold tracking-widest text-muted'>
                                            0{i + 1}
                                        </span>
                                    </div>
                                    <h3 className='mt-5 font-display text-xl font-bold'>
                                        {s.title}
                                    </h3>
                                    <p className='mt-2 text-muted'>{s.text}</p>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <section id='projects' className={`${wrap} py-20`}>
                <div className='max-w-2xl'>
                    <p className='eyebrow'>Selected Work</p>
                    <h2 className='section-title mt-3 font-display font-bold'>
                        Selected projects
                    </h2>
                    <p className='mt-3 text-muted'>
                        Real builds with source code you can read.
                    </p>
                </div>
                <div className='mt-10 grid gap-6 md:grid-cols-2'>
                    {projects.map((p, i) => {
                        const featured = i === 0;
                        return (
                            <article
                                key={p.title}
                                className={`card-interactive reveal group overflow-hidden ${
                                    featured
                                        ? 'md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]'
                                        : 'flex flex-col'
                                }`}
                            >
                                <div className='relative overflow-hidden bg-surface-2'>
                                    {featured && (
                                        <span className='absolute left-4 top-4 z-10 rounded-full border border-line/80 bg-surface/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-link shadow-xs backdrop-blur-md'>
                                            Featured
                                        </span>
                                    )}
                                    {p.image ? (
                                        <Image
                                            src={p.image}
                                            alt={`${p.title} screenshot`}
                                            width={800}
                                            height={500}
                                            loading='lazy'
                                            className='aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'
                                        />
                                    ) : (
                                        <div
                                            className='grid aspect-[16/10] h-full w-full place-items-center bg-[radial-gradient(var(--grid-dot)_1.25px,transparent_1.25px)] bg-[length:20px_20px] p-6'
                                            role='img'
                                            aria-label={`${p.title} screenshot placeholder`}
                                        >
                                            <div className='flex flex-col items-center gap-3 text-center'>
                                                <span className='grid h-14 w-14 place-items-center rounded-2xl border border-line bg-surface font-display text-lg font-extrabold text-link shadow-xs'>
                                                    {getInitials(p.title)}
                                                </span>
                                                <span className='font-display text-2xl font-bold text-fg'>
                                                    {p.title}
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className='flex flex-1 flex-col p-6 sm:p-7'>
                                    <h3 className='font-display text-2xl font-bold'>
                                        {p.title}
                                    </h3>
                                    <p className='mt-2.5 text-muted'>
                                        {p.desc}
                                    </p>
                                    {p.tags.length > 0 && (
                                        <ul className='mt-4 flex flex-wrap gap-2'>
                                            {p.tags.map((t) => (
                                                <li
                                                    key={t}
                                                    className='rounded-full border border-line/80 bg-surface-2 px-3 py-1 text-xs font-medium text-muted'
                                                >
                                                    {t}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                    <div className='mt-auto flex flex-wrap gap-3 pt-6'>
                                        <a
                                            href={p.github}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='btn btn-ghost'
                                        >
                                            Source code
                                            <ArrowUpRight
                                                size={16}
                                                aria-hidden='true'
                                            />
                                        </a>
                                        {p.live && (
                                            <a
                                                href={p.live}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className='btn btn-primary'
                                            >
                                                Live demo
                                                <ArrowUpRight
                                                    size={16}
                                                    aria-hidden='true'
                                                />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section
                id='about'
                className='border-y border-line bg-surface-2/40 py-20'
            >
                <div className={wrap}>
                    <div className='max-w-2xl'>
                        <p className='eyebrow'>About</p>
                        <h2 className='section-title mt-3 font-display font-bold'>
                            One developer, from database to interface
                        </h2>
                    </div>
                    <div className='mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]'>
                        <div className='card reveal flex flex-col justify-between p-6 sm:p-8'>
                            <div>
                                <p className='text-lg text-muted'>
                                    I&apos;m a Google Certified Associate Cloud
                                    Engineer with a B.Sc. in Computer Science
                                    (Cum Laude). I work mostly in the JavaScript
                                    ecosystem and care about code that stays
                                    simple, scalable and maintainable.
                                </p>
                            </div>
                            <div className='mt-8 border-t border-line pt-6'>
                                <h3 className='text-xs font-bold uppercase tracking-[0.14em] text-link'>
                                    Core Stack
                                </h3>
                                <ul className='mt-4 flex flex-wrap gap-2'>
                                    {stack.map((s) => (
                                        <li
                                            key={s}
                                            className='rounded-full border border-line/80 bg-surface-2 px-3.5 py-1.5 text-sm font-medium text-fg'
                                        >
                                            {s}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className='card reveal p-6 sm:p-8'>
                            <h3 className='font-display text-xl font-bold'>
                                Credentials &amp; Certifications
                            </h3>
                            <ul className='mt-5 divide-y divide-line'>
                                {credentials.map((c) => (
                                    <li
                                        key={c}
                                        className='flex items-start gap-3 py-3.5 first:pt-0 last:pb-0'
                                    >
                                        <span className='mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand/12 text-link'>
                                            <Award
                                                size={15}
                                                aria-hidden='true'
                                            />
                                        </span>
                                        <span className='text-fg'>{c}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className={`${wrap} py-20`}>
                <div className='max-w-2xl'>
                    <p className='eyebrow'>Testimonials</p>
                    <h2 className='section-title mt-3 font-display font-bold'>
                        What clients say
                    </h2>
                </div>
                <div className='mt-10 grid gap-6 lg:grid-cols-3'>
                    {testimonials.map((t) => (
                        <figure
                            key={t.name}
                            className='card reveal flex flex-col p-6 sm:p-7'
                        >
                            <span className='grid h-10 w-10 place-items-center rounded-xl bg-brand/12 text-link'>
                                <Quote size={18} aria-hidden='true' />
                            </span>
                            <blockquote className='mt-5 text-muted'>
                                {t.quote}
                            </blockquote>
                            <figcaption className='mt-auto flex items-center gap-3 border-t border-line/70 pt-5'>
                                <span
                                    className='grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface-2 font-display text-sm font-bold text-link'
                                    aria-hidden='true'
                                >
                                    {getInitials(t.name)}
                                </span>
                                <div>
                                    <span className='block font-display font-bold text-fg'>
                                        {t.name}
                                    </span>
                                    <span className='block text-sm text-muted'>
                                        {t.source}
                                    </span>
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            <section
                id='blog'
                className='border-y border-line bg-surface-2/40 py-20'
            >
                <div className={wrap}>
                    <div className='flex flex-wrap items-end justify-between gap-4'>
                        <div>
                            <p className='eyebrow'>Writing</p>
                            <h2 className='section-title mt-3 font-display font-bold'>
                                From the blog
                            </h2>
                        </div>
                        {site.blog && (
                            <a
                                href={site.blog}
                                target='_blank'
                                rel='noopener noreferrer'
                                className='btn btn-ghost !min-h-10 !rounded-xl !px-4 text-sm'
                            >
                                All posts
                                <ArrowUpRight size={15} aria-hidden='true' />
                            </a>
                        )}
                    </div>
                    <div className='card reveal mt-8 overflow-hidden'>
                        <ul className='divide-y divide-line'>
                            {posts.map((p) => {
                                const formatted = formatDate(p.date);
                                const row = (
                                    <>
                                        <span className='font-display text-lg font-bold transition-colors group-hover:text-hover sm:text-xl'>
                                            {p.title}
                                        </span>
                                        <span className='flex shrink-0 items-center gap-2 text-sm text-muted'>
                                            <time dateTime={p.date}>
                                                {formatted}
                                            </time>
                                            {p.url && (
                                                <ArrowUpRight
                                                    size={16}
                                                    className='text-link transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-hover'
                                                    aria-hidden='true'
                                                />
                                            )}
                                        </span>
                                    </>
                                );
                                const cls =
                                    'group flex flex-col gap-2 px-6 py-5 transition-colors hover:bg-surface-2/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6';
                                return (
                                    <li key={p.title}>
                                        {p.url ? (
                                            <a
                                                href={p.url}
                                                target='_blank'
                                                rel='noopener noreferrer'
                                                className={cls}
                                            >
                                                {row}
                                            </a>
                                        ) : (
                                            <div className={cls}>{row}</div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </section>

            <section
                id='contact'
                className={`${wrap} grid items-start gap-12 py-20 md:grid-cols-[1fr_1.1fr]`}
            >
                <div>
                    <p className='eyebrow'>Contact</p>
                    <h2
                        id='contact-heading'
                        className='section-title mt-3 font-display font-bold'
                    >
                        Have a system that needs rethinking, or an idea that
                        needs a solid foundation?
                    </h2>
                    <p className='mt-4 max-w-[50ch] text-muted'>
                        Tell me what you&apos;re building. I reply with a clear
                        next step.
                    </p>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <a
                            href={wa}
                            className='btn btn-primary'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <MessageCircle size={18} aria-hidden='true' />
                            Contact on WhatsApp
                        </a>
                        <a
                            href={mail}
                            className='btn btn-ghost'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <Mail size={18} aria-hidden='true' />
                            {site.email}
                        </a>
                    </div>
                    <div className='mt-8 border-t border-line pt-6'>
                        <p className='text-xs font-bold uppercase tracking-[0.14em] text-muted'>
                            Elsewhere
                        </p>
                        <ul className='mt-3 flex flex-wrap gap-2.5'>
                            {[
                                { label: 'GitHub', href: site.github },
                                { label: 'LinkedIn', href: site.linkedin },
                                { label: 'Facebook', href: site.facebook },
                                { label: 'X', href: site.x },
                            ].map((social) => (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface px-3.5 py-2 text-sm font-semibold text-fg transition-colors hover:border-hover hover:text-hover'
                                    >
                                        {social.label}
                                        <ArrowUpRight
                                            size={14}
                                            aria-hidden='true'
                                        />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className='card p-6 sm:p-8'>
                    <ContactForm />
                </div>
            </section>
        </>
    );
}
