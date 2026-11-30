import type {IncomingMessage, ServerResponse} from 'http';

const VALID_SERVICES = new Set([
  'Audit & Assurance',
  'Taxation',
  'Risk Management',
  'Litigation',
  'Consultancy & Advisory',
  'Corporate Services',
  'Book Keeping',
  'RWA Services',
  'General Enquiry',
]);

async function readJsonBody(req: IncomingMessage & {body?: unknown}): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        resolve(null);
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default async function handler(
  req: IncomingMessage & {body?: unknown; method?: string},
  res: ServerResponse,
) {
  if (req.method !== 'POST') {
    sendJson(res, 405, {ok: false, message: 'Method not allowed'});
    return;
  }

  const body = await readJsonBody(req);
  if (!body || typeof body !== 'object') {
    sendJson(res, 400, {
      ok: false,
      errors: {form: 'Invalid request payload.'},
      message: 'Please review the highlighted fields and try again.',
    });
    return;
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const phone = typeof raw.phone === 'string' ? raw.phone.trim() : '';
  const organization =
    typeof raw.organization === 'string' ? raw.organization.trim() : '';
  const service =
    typeof raw.service === 'string' ? raw.service.trim() : 'General Enquiry';
  const preferredMode =
    typeof raw.preferredMode === 'string' ? raw.preferredMode.trim() : 'Phone / Video Consultation';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 120) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }
  const phoneDigits = phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Please provide a valid 10-digit phone number.';
  }
  if (!VALID_SERVICES.has(service)) {
    errors.service = 'Please select a valid service category.';
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Please briefly describe your requirement (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    sendJson(res, 400, {
      ok: false,
      errors,
      message: 'Please review the highlighted fields and try again.',
    });
    return;
  }

  const referenceId = `JKA-${Date.now().toString(36).toUpperCase()}`;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipient =
    process.env.FIRM_CONTACT_EMAIL?.trim() || 'jitenderkhushiandassociates@gmail.com';

  let emailDispatched = false;
  if (resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'JKA Website <onboarding@resend.dev>',
          to: [recipient],
          reply_to: email,
          subject: `[JKA Consultation ${referenceId}] ${service} — ${name}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${name}`,
            `Organization: ${organization || 'Not specified'}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Service: ${service}`,
            `Preferred Mode: ${preferredMode}`,
            '',
            'Requirement Details:',
            message,
          ].join('\n'),
        }),
      });
      emailDispatched = response.ok;
    } catch {
      emailDispatched = false;
    }
  }

  sendJson(res, 201, {
    ok: true,
    referenceId,
    emailDispatched,
    message: emailDispatched
      ? 'Your consultation request has been received and forwarded to our partners.'
      : 'Your consultation request has been validated. Automated email relay (RESEND_API_KEY) is not configured in this deployment — please use the direct email button below or call our Chennai office directly.',
  });
}
