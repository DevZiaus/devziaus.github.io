interface EdgeContext {
  ip: string;
  next: () => Promise<Response>;
}

declare const Netlify: {
  env: {
    get(key: string): string | undefined;
  };
};

const MAX_BODY_BYTES = 32_768;
const MIN_SUBMIT_MS = 2_000;
const MAX_SUBMIT_MS = 24 * 60 * 60 * 1_000;
const TURNSTILE_VERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function jsonResponse(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

async function readFormFields(
  request: Request
): Promise<Map<string, string> | Response> {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Submission is too large.' }, 413);
  }

  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  const fields = new Map<string, string>();

  if (contentType.includes('application/x-www-form-urlencoded')) {
    const raw = await request.clone().text();
    if (raw.length > MAX_BODY_BYTES) {
      return jsonResponse({ error: 'Submission is too large.' }, 413);
    }
    const params = new URLSearchParams(raw);
    for (const [key, value] of params.entries()) {
      fields.set(key, value);
    }
    return fields;
  }

  if (contentType.includes('multipart/form-data')) {
    const formData = await request.clone().formData();
    formData.forEach((value, key) => {
      if (typeof value === 'string') {
        fields.set(key, value);
      }
    });
    return fields;
  }

  return jsonResponse({ error: 'Unsupported content type.' }, 415);
}

export default async function verifyContact(
  request: Request,
  context: EdgeContext
): Promise<Response> {
  if (request.method !== 'POST') {
    return context.next();
  }

  // Reject cross-origin form POSTs.
  const originHeader = request.headers.get('origin');
  if (originHeader) {
    try {
      const requestOrigin = new URL(request.url).origin;
      if (new URL(originHeader).origin !== requestOrigin) {
        return jsonResponse({ error: 'Invalid request origin.' }, 403);
      }
    } catch {
      return jsonResponse({ error: 'Invalid request origin.' }, 403);
    }
  }

  let parsed: Map<string, string> | Response;
  try {
    parsed = await readFormFields(request);
  } catch {
    return jsonResponse({ error: 'Could not read form submission.' }, 400);
  }
  if (parsed instanceof Response) {
    return parsed;
  }

  const formName = (parsed.get('form-name') || '').trim();
  if (formName !== 'contact') {
    return jsonResponse({ error: 'Unknown form.' }, 403);
  }

  // Layer 1: Honeypot trap — silently succeed so bots do not retry.
  const botField = (parsed.get('bot-field') || '').trim();
  if (botField.length > 0) {
    return jsonResponse({ ok: true }, 200);
  }

  // Layer 2: Minimum time-on-form check to block instant scripted posts.
  const startedAtRaw = (parsed.get('started-at') || '').trim();
  const startedAt = Number(startedAtRaw);
  const elapsed = Date.now() - startedAt;
  if (
    !startedAtRaw ||
    !Number.isFinite(startedAt) ||
    elapsed < MIN_SUBMIT_MS ||
    elapsed > MAX_SUBMIT_MS
  ) {
    return jsonResponse(
      {
        error:
          'Please take a moment to review your message and try sending again.',
      },
      400
    );
  }

  // Layer 3: Server-side field validation.
  const name = (parsed.get('name') || '').trim();
  const email = (parsed.get('email') || '').trim();
  const message = (parsed.get('message') || '').trim();

  if (name.length < 2 || name.length > 100) {
    return jsonResponse(
      { error: 'Please enter your name (2 to 100 characters).' },
      400
    );
  }
  if (email.length < 5 || email.length > 254 || !EMAIL_RE.test(email)) {
    return jsonResponse(
      { error: 'Please enter a valid email address.' },
      400
    );
  }
  if (message.length < 10 || message.length > 5000) {
    return jsonResponse(
      { error: 'Please enter a message (10 to 5,000 characters).' },
      400
    );
  }

  // Layer 4: Cloudflare Turnstile server-side token verification.
  const secretKey = Netlify.env.get('TURNSTILE_SECRET_KEY');
  if (!secretKey) {
    console.error(
      'TURNSTILE_SECRET_KEY is not set in Netlify environment variables.'
    );
    return jsonResponse(
      {
        error:
          'Contact form verification is not configured yet. Please email contact@devziaus.tech directly.',
      },
      503
    );
  }

  const turnstileToken = (parsed.get('cf-turnstile-response') || '').trim();
  if (!turnstileToken || turnstileToken.length > 2048) {
    return jsonResponse(
      { error: 'Please complete the human verification check.' },
      400
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8_000);
  try {
    const verifyBody = new URLSearchParams({
      secret: secretKey,
      response: turnstileToken,
      remoteip: context.ip || '',
      idempotency_key: crypto.randomUUID(),
    });

    const verifyRes = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: verifyBody.toString(),
      signal: controller.signal,
    });

    if (!verifyRes.ok) {
      return jsonResponse(
        { error: 'Verification service is unavailable. Please try again.' },
        502
      );
    }

    const outcome = (await verifyRes.json()) as {
      success?: boolean;
      action?: string;
    };

    if (!outcome.success) {
      return jsonResponse(
        { error: 'Verification failed. Please complete the check again.' },
        403
      );
    }

    if (outcome.action && outcome.action !== 'contact') {
      return jsonResponse(
        { error: 'Verification token mismatch. Please try again.' },
        403
      );
    }
  } catch {
    return jsonResponse(
      { error: 'Could not verify the security check. Please try again.' },
      502
    );
  } finally {
    clearTimeout(timeoutId);
  }

  // All checks passed: forward untouched request to Netlify Forms (which runs Akismet + emails contact@devziaus.tech).
  return context.next();
}

export const config = {
  path: '/*',
  method: 'POST' as const,
};
