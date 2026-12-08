import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const distDir = path.resolve(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');
const isDevLifecycle = process.env.npm_lifecycle_event === 'dev';
const isProduction =
  process.env.NODE_ENV === 'production' || (!isDevLifecycle && fs.existsSync(distIndex));

interface ConsultationPayload {
  name: string;
  email: string;
  phone: string;
  organization?: string;
  service: string;
  preferredMode?: string;
  message: string;
}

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

function validateConsultation(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: ConsultationPayload;
} {
  if (!body || typeof body !== 'object') {
    return {valid: false, errors: {form: 'Invalid request payload.'}};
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
    return {valid: false, errors};
  }

  return {
    valid: true,
    errors: {},
    data: {
      name,
      email,
      phone,
      organization,
      service,
      preferredMode,
      message,
    },
  };
}

async function dispatchEmailIfConfigured(
  referenceId: string,
  payload: ConsultationPayload,
): Promise<boolean> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipient =
    process.env.FIRM_CONTACT_EMAIL?.trim() || 'jitenderkhushiandassociates@gmail.com';

  if (!resendApiKey) {
    return false;
  }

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
        reply_to: payload.email,
        subject: `[JKA Consultation ${referenceId}] ${payload.service} — ${payload.name}`,
        text: [
          `Reference: ${referenceId}`,
          `Name: ${payload.name}`,
          `Organization: ${payload.organization || 'Not specified'}`,
          `Email: ${payload.email}`,
          `Phone: ${payload.phone}`,
          `Service: ${payload.service}`,
          `Preferred Mode: ${payload.preferredMode || 'Not specified'}`,
          '',
          'Requirement Details:',
          payload.message,
        ].join('\n'),
      }),
    });

    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      emailDispatchConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
    });
  });

  app.post('/api/consultation', async (req: Request, res: Response) => {
    const validation = validateConsultation(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        ok: false,
        errors: validation.errors,
        message: 'Please review the highlighted fields and try again.',
      });
      return;
    }

    const referenceId = `JKA-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      submittedAt: new Date().toISOString(),
      ...validation.data,
    };

    let persisted = false;
    try {
      const dataDir = path.resolve(__dirname, 'data');
      fs.mkdirSync(dataDir, {recursive: true});
      fs.appendFileSync(
        path.join(dataDir, 'enquiries.jsonl'),
        `${JSON.stringify(record)}\n`,
        'utf8',
      );
      persisted = true;
    } catch {
      persisted = false;
    }

    const emailDispatched = await dispatchEmailIfConfigured(referenceId, validation.data);

    if (!persisted && !emailDispatched) {
      res.status(503).json({
        ok: false,
        emailDispatched: false,
        message:
          'Automated enquiry storage is currently unavailable. Please email jitenderkhushiandassociates@gmail.com or call our Chennai office directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId,
      persisted,
      emailDispatched,
      message: emailDispatched
        ? 'Your consultation request has been received and forwarded to our partners.'
        : 'Your consultation request has been recorded on our server. Automated email relay is not configured in this environment — please use the direct email button below or call our office for immediate scheduling.',
    });
  });

  if (!isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.use(express.static(path.resolve(__dirname, 'public')));
    app.get('*', (req: Request, res: Response) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ok: false, message: 'API route not found'});
        return;
      }
      res.sendFile(distIndex);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JKA server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start JKA server:', err);
  process.exit(1);
});
