import {AlertCircle, CheckCircle2, Loader2, Mail, Send} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {FIRM_INFO, SERVICES} from '../data/firmData';

interface ConsultationFormProps {
  defaultService?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  organization: string;
  service: string;
  preferredMode: string;
  message: string;
}

interface SubmissionResult {
  referenceId: string;
  emailDispatched: boolean;
  message: string;
  submittedPayload: FormState;
}

export function ConsultationForm({defaultService = 'Audit & Assurance'}: ConsultationFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    organization: '',
    service: defaultService,
    preferredMode: 'Phone / Video Consultation',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  useEffect(() => {
    setForm((prev) => ({...prev, service: defaultService}));
  }, [defaultService]);

  const validateClient = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/[^\d]/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message =
        'Please provide a brief summary of your requirement (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClient()) {
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        setServerError(
          data.message || 'Unable to submit your enquiry right now. Please email us directly.',
        );
        return;
      }

      setResult({
        referenceId: data.referenceId,
        emailDispatched: Boolean(data.emailDispatched),
        message: data.message,
        submittedPayload: {...form},
      });
      setErrors({});
    } catch {
      setServerError(
        `Network error while submitting. Please contact us directly at ${FIRM_INFO.email}.`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setServerError(null);
    setErrors({});
    setForm({
      name: '',
      email: '',
      phone: '',
      organization: '',
      service: defaultService,
      preferredMode: 'Phone / Video Consultation',
      message: '',
    });
  };

  const buildMailtoHref = (payload: FormState, refId?: string) => {
    const subject = encodeURIComponent(
      `[Consultation Enquiry${refId ? ` ${refId}` : ''}] ${payload.service} — ${payload.name}`,
    );
    const body = encodeURIComponent(
      [
        refId ? `Reference ID: ${refId}` : '',
        `Name: ${payload.name}`,
        `Organization: ${payload.organization || 'N/A'}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `Service Area: ${payload.service}`,
        `Preferred Mode: ${payload.preferredMode}`,
        '',
        'Requirement Summary:',
        payload.message,
      ]
        .filter(Boolean)
        .join('\n'),
    );
    return `mailto:${FIRM_INFO.email}?subject=${subject}&body=${body}`;
  };

  if (result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-[#FDFCF9] border border-[#C49D52]/55 rounded-lg p-6 sm:p-8 space-y-5 shadow-[0_14px_34px_-18px_rgba(19,31,51,0.12)]"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#0F5132] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038] tabular-nums">
              Reference {result.referenceId}
            </div>
            <h3 className="mt-1 font-display text-2xl font-semibold text-[#131F33]">
              Consultation Request Received
            </h3>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-[#4A5568]">{result.message}</p>

        {!result.emailDispatched && (
          <div className="bg-[#FAF8F3] border border-[#E6DFD1] rounded-md p-4">
            <p className="text-xs leading-relaxed text-[#4A5568]">
              Automated SMTP email relay is not configured on this server instance. You may also
              send a direct copy to our partners via your email client or call our Chennai office
              directly.
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-1">
          {!result.emailDispatched && (
            <a
              href={buildMailtoHref(result.submittedPayload, result.referenceId)}
              className="inline-flex items-center gap-2 rounded-md bg-[#131F33] px-4 py-2.5 text-xs font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] transition-colors min-h-[40px]"
            >
              <Mail className="w-3.5 h-3.5 text-[#D6B572]" aria-hidden="true" />
              <span>Send via Email Client</span>
            </a>
          )}
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center rounded-md border border-[#DED5C3] bg-white px-4 py-2.5 text-xs font-semibold text-[#131F33] hover:border-[#C49D52] transition-colors cursor-pointer min-h-[40px]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg p-6 sm:p-8 space-y-5 shadow-[0_14px_34px_-18px_rgba(19,31,51,0.12)]"
    >
      <div className="border-b border-[#EAE3D5] pb-5">
        <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#A88038]">
          Private Client Intake
        </div>
        <h3 className="mt-1 font-display text-2xl font-semibold text-[#131F33]">
          Schedule a Consultation
        </h3>
        <p className="mt-1.5 text-sm text-[#4A5568]">
          Share your compliance, audit, taxation, or advisory requirements and our partners will
          respond promptly.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" aria-hidden="true" />
          <div className="space-y-2">
            <p>{serverError}</p>
            <a
              href={buildMailtoHref(form)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold underline text-red-900"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Email {FIRM_INFO.email} directly</span>
            </a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="jka-name"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
          >
            Full Name <span className="text-[#A88038]">*</span>
          </label>
          <input
            id="jka-name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({...prev, name: e.target.value}));
              if (errors.name) setErrors((prev) => ({...prev, name: ''}));
            }}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] placeholder:text-[#6E7787] focus:border-[#C49D52] focus:bg-white focus:outline-none min-h-[44px]"
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label
            htmlFor="jka-org"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
          >
            Organization / Entity
          </label>
          <input
            id="jka-org"
            name="organization"
            type="text"
            value={form.organization}
            onChange={(e) => setForm((prev) => ({...prev, organization: e.target.value}))}
            placeholder="Company, RWA, or Individual"
            className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] placeholder:text-[#6E7787] focus:border-[#C49D52] focus:bg-white focus:outline-none min-h-[44px]"
          />
        </div>

        <div>
          <label
            htmlFor="jka-email"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
          >
            Email Address <span className="text-[#A88038]">*</span>
          </label>
          <input
            id="jka-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({...prev, email: e.target.value}));
              if (errors.email) setErrors((prev) => ({...prev, email: ''}));
            }}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] placeholder:text-[#6E7787] focus:border-[#C49D52] focus:bg-white focus:outline-none min-h-[44px]"
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label
            htmlFor="jka-phone"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
          >
            Phone Number <span className="text-[#A88038]">*</span>
          </label>
          <input
            id="jka-phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({...prev, phone: e.target.value}));
              if (errors.phone) setErrors((prev) => ({...prev, phone: ''}));
            }}
            placeholder="+91 98XXXXXXXX"
            aria-invalid={Boolean(errors.phone)}
            className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] placeholder:text-[#6E7787] focus:border-[#C49D52] focus:bg-white focus:outline-none tabular-nums min-h-[44px]"
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label
            htmlFor="jka-service"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
          >
            Service Required
          </label>
          <select
            id="jka-service"
            name="service"
            value={form.service}
            onChange={(e) => setForm((prev) => ({...prev, service: e.target.value}))}
            className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] focus:border-[#C49D52] focus:bg-white focus:outline-none min-h-[44px]"
          >
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
            <option value="General Enquiry">General Enquiry</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="jka-mode"
            className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
          >
            Preferred Mode
          </label>
          <select
            id="jka-mode"
            name="preferredMode"
            value={form.preferredMode}
            onChange={(e) => setForm((prev) => ({...prev, preferredMode: e.target.value}))}
            className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] focus:border-[#C49D52] focus:bg-white focus:outline-none min-h-[44px]"
          >
            <option value="Phone / Video Consultation">Phone / Video Consultation</option>
            <option value="In-Person Meeting (Choolai, Chennai)">
              In-Person Meeting (Choolai, Chennai)
            </option>
            <option value="Email Correspondence">Email Correspondence</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="jka-message"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#131F33] mb-1.5"
        >
          Brief Summary of Requirement <span className="text-[#A88038]">*</span>
        </label>
        <textarea
          id="jka-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({...prev, message: e.target.value}));
            if (errors.message) setErrors((prev) => ({...prev, message: ''}));
          }}
          placeholder="Please describe the nature of audit, taxation, compliance, or advisory assistance you require..."
          aria-invalid={Boolean(errors.message)}
          className="w-full rounded-md border border-[#DED5C3] bg-[#FAF8F3]/60 px-3.5 py-2.5 text-sm text-[#131F33] placeholder:text-[#6E7787] focus:border-[#C49D52] focus:bg-white focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#6E7787]">
          All client communications are treated with strict professional confidentiality.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#131F33] px-6 py-3 text-sm font-semibold text-[#FAF8F3] hover:bg-[#1B2B44] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap min-h-[46px] shadow-sm"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#D6B572]" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Request Consultation</span>
              <Send className="w-4 h-4 text-[#D6B572]" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
