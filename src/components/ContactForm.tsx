'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from 'lucide-react';
import { site } from '@/data/site';

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action?: string;
      theme?: 'light' | 'dark' | 'auto';
      callback?: (token: string) => void;
      'expired-callback'?: () => void;
      'error-callback'?: () => void;
    }
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';
const TURNSTILE_SCRIPT_ID = 'cf-turnstile-script';
const TURNSTILE_SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const MIN_SUBMIT_MS = 2_000;

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

function linkError(el: HTMLElement, shown: boolean) {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute('aria-describedby') || '')
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
  else el.removeAttribute('aria-describedby');
}

function spokenText(node: HTMLElement): string {
  const copy = node.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute('aria-label')}: `);
  });
  return (copy.textContent || '').replace(/\s+/g, ' ').trim();
}

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const turnstileBoxRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const startedAtRef = useRef<number>(0);

  const [status, setStatus] = useState<FormStatus>('idle');
  const [serverError, setServerError] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileError, setTurnstileError] = useState('');

  // Record mount timestamp on client so static export never bakes build time.
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  // Load and render Cloudflare Turnstile widget when site key is configured.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !turnstileBoxRef.current) return;

    let cancelled = false;
    const container = turnstileBoxRef.current;

    const renderWidget = () => {
      if (cancelled || !window.turnstile || !container) return;
      if (turnstileWidgetIdRef.current) return;
      const isDark = document.documentElement.classList.contains('dark');
      turnstileWidgetIdRef.current = window.turnstile.render(container, {
        sitekey: TURNSTILE_SITE_KEY,
        action: 'contact',
        theme: isDark ? 'dark' : 'light',
        callback: (token: string) => {
          setTurnstileToken(token);
          setTurnstileError('');
        },
        'expired-callback': () => {
          setTurnstileToken('');
          setTurnstileError(
            'Security check expired. Please verify again before sending.'
          );
        },
        'error-callback': () => {
          setTurnstileToken('');
          setTurnstileError(
            `Security check could not load. Please retry or email ${site.email} directly.`
          );
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      let script = document.getElementById(
        TURNSTILE_SCRIPT_ID
      ) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement('script');
        script.id = TURNSTILE_SCRIPT_ID;
        script.src = TURNSTILE_SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        document.head.append(script);
      }
      script.addEventListener('load', renderWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener('load', renderWidget);
        if (turnstileWidgetIdRef.current) {
          window.turnstile?.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current) {
        window.turnstile?.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  // Sync aria-invalid, dynamic aria-describedby, and polite announcements with :user-invalid.
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    let announceTimer: ReturnType<typeof setTimeout> | undefined;
    let announcedField: Element | undefined;

    const announceError = (el: HTMLInputElement | HTMLTextAreaElement) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const errorEl = document.getElementById(errorId);
      if (!errorEl) return;
      const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
      clearTimeout(announceTimer);
      announcer.textContent = '';
      announcedField = el;
      announceTimer = setTimeout(() => {
        announcer.textContent = label + spokenText(errorEl);
      }, 500);
    };

    const syncAria = (target: EventTarget | null, announce = false) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement
        )
      ) {
        return;
      }
      if (target.type === 'hidden' || target.name === 'bot-field') return;

      const invalid = target.matches(':user-invalid');
      if (invalid) {
        if (announce && !announced.has(target)) {
          announceError(target);
          announced.add(target);
        }
        target.setAttribute('aria-invalid', 'true');
        linkError(target, true);
        flagged.add(target);
      } else if (
        flagged.has(target) ||
        target.getAttribute('aria-invalid') !== 'true'
      ) {
        target.setAttribute('aria-invalid', 'false');
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedField === target) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    form
      .querySelectorAll('input:not([type="hidden"]), textarea')
      .forEach((el) => syncAria(el));

    const onBlur = (e: FocusEvent) => syncAria(e.target, true);
    const onInput = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement
      ) {
        target.setCustomValidity('');
        if (target.hasAttribute('aria-invalid')) syncAria(target);
      }
    };
    const onInvalid = (e: Event) => {
      const target = e.target;
      if (
        target instanceof HTMLInputElement &&
        target.type === 'email' &&
        (target.validity.typeMismatch || target.validity.patternMismatch)
      ) {
        target.setCustomValidity(
          'Enter an email address in the format you@example.com.'
        );
      }
      if (target instanceof Element) announced.add(target);
      syncAria(target);
    };
    const onReset = () => {
      setTimeout(() => {
        form
          .querySelectorAll('input:not([type="hidden"]), textarea')
          .forEach((el) => syncAria(el));
      });
    };

    form.addEventListener('blur', onBlur, true);
    form.addEventListener('input', onInput);
    form.addEventListener('invalid', onInvalid, true);
    form.addEventListener('reset', onReset, true);

    return () => {
      clearTimeout(announceTimer);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('input', onInput);
      form.removeEventListener('invalid', onInvalid, true);
      form.removeEventListener('reset', onReset, true);
    };
  }, []);

  const resetTurnstile = () => {
    setTurnstileToken('');
    if (turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = e.currentTarget;
    setServerError('');
    setTurnstileError('');

    const elapsed = Date.now() - startedAtRef.current;
    if (!startedAtRef.current || elapsed < MIN_SUBMIT_MS) {
      setStatus('error');
      setServerError(
        'Please take a moment to review your message before sending.'
      );
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setTurnstileError('Please complete the human verification check.');
      turnstileBoxRef.current?.focus();
      return;
    }

    setStatus('submitting');

    try {
      const formData = new FormData(form);
      const payload = new URLSearchParams();
      payload.set('form-name', 'contact');
      payload.set('bot-field', String(formData.get('bot-field') ?? ''));
      payload.set('started-at', String(startedAtRef.current));
      payload.set('name', String(formData.get('name') ?? '').trim());
      payload.set('email', String(formData.get('email') ?? '').trim());
      payload.set('message', String(formData.get('message') ?? '').trim());
      if (turnstileToken) {
        payload.set('cf-turnstile-response', turnstileToken);
      }

      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      });

      if (!res.ok) {
        let message = `Could not send your message right now. Please try again or email ${site.email} directly.`;
        try {
          const data = (await res.json()) as { error?: string };
          if (data?.error) message = data.error;
        } catch {
          // Response may be plain HTML from Netlify or local dev server.
        }
        setStatus('error');
        setServerError(message);
        resetTurnstile();
        return;
      }

      setStatus('success');
      form.reset();
      startedAtRef.current = Date.now();
      resetTurnstile();
    } catch {
      setStatus('error');
      setServerError(
        `Network error while sending. Please check your connection or email ${site.email} directly.`
      );
      resetTurnstile();
    }
  };

  return (
    <>
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />
      <form
        ref={formRef}
        name="contact"
        method="POST"
        action="/__forms.html"
        aria-labelledby="contact-heading"
        onSubmit={handleSubmit}
        className="grid gap-5"
      >
        <input type="hidden" name="form-name" value="contact" />

        {/* Honeypot trap: hidden from assistive tech and keyboard focus */}
        <div aria-hidden="true" className="honeypot">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="bot-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="contact-name" className="font-medium">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            enterKeyHint="next"
            required
            minLength={2}
            maxLength={100}
            aria-invalid="false"
            data-error="contact-name-error"
            className="field"
          />
          <p id="contact-name-error" className="error-msg">
            <AlertCircle
              size={16}
              role="img"
              aria-label="Error"
              className="mt-0.5 shrink-0"
            />
            <span>Please enter your name (at least 2 characters).</span>
          </p>
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="contact-email" className="font-medium">
            Email <span aria-hidden="true">*</span>
          </label>
          <p id="contact-email-hint" className="field-hint">
            Format: you@example.com
          </p>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            required
            maxLength={254}
            pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}"
            aria-invalid="false"
            aria-describedby="contact-email-hint"
            data-error="contact-email-error"
            className="field"
          />
          <p id="contact-email-error" className="error-msg">
            <AlertCircle
              size={16}
              role="img"
              aria-label="Error"
              className="mt-0.5 shrink-0"
            />
            <span>Enter an email address in the format you@example.com.</span>
          </p>
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="contact-message" className="font-medium">
            What do you need built? <span aria-hidden="true">*</span>
          </label>
          <p id="contact-message-hint" className="field-hint">
            Share a short summary of your project (at least 10 characters).
          </p>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={10}
            maxLength={5000}
            aria-invalid="false"
            aria-describedby="contact-message-hint"
            data-error="contact-message-error"
            className="field resize-y"
          />
          <p id="contact-message-error" className="error-msg">
            <AlertCircle
              size={16}
              role="img"
              aria-label="Error"
              className="mt-0.5 shrink-0"
            />
            <span>
              Please describe what you need built (at least 10 characters).
            </span>
          </p>
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div className="grid gap-1.5">
            <div
              ref={turnstileBoxRef}
              tabIndex={-1}
              aria-label="Human verification"
              className="min-h-[65px] outline-none"
            />
            {turnstileError && (
              <p role="alert" className="flex items-start gap-2 text-sm text-red-700 dark:text-red-400">
                <AlertCircle
                  size={16}
                  role="img"
                  aria-label="Error"
                  className="mt-0.5 shrink-0"
                />
                <span>{turnstileError}</span>
              </p>
            )}
          </div>
        ) : (
          <p className="flex items-center gap-2 text-sm text-muted">
            <ShieldCheck size={16} aria-hidden className="shrink-0" />
            <span>
              Spam protection activates once{' '}
              <code>NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> is configured.
            </span>
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="btn btn-primary w-fit"
          >
            {status === 'submitting' && (
              <Loader2 size={18} aria-hidden className="animate-spin" />
            )}
            {status === 'submitting' ? 'Sending message...' : 'Send message'}
          </button>
        </div>

        {status === 'success' && (
          <p
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 rounded-xl border border-emerald-600/30 bg-emerald-500/10 p-4 text-sm text-emerald-900 dark:text-emerald-200"
          >
            <CheckCircle2 size={18} aria-hidden className="mt-0.5 shrink-0" />
            <span>
              Message sent. Thanks for reaching out — I&apos;ll reply from{' '}
              <strong>{site.email}</strong>.
            </span>
          </p>
        )}

        {status === 'error' && serverError && (
          <p
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-600/30 bg-red-500/10 p-4 text-sm text-red-900 dark:text-red-200"
          >
            <AlertCircle
              size={18}
              role="img"
              aria-label="Error"
              className="mt-0.5 shrink-0"
            />
            <span>
              {serverError}{' '}
              <a
                href={`mailto:${site.email}`}
                className="font-semibold underline underline-offset-2 hover:text-hover"
              >
                Email {site.email}
              </a>
            </span>
          </p>
        )}
      </form>
    </>
  );
}
