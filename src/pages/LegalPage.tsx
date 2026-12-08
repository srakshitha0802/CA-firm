import {ArrowLeft} from 'lucide-react';
import {FIRM_INFO} from '../data/firmData';
import type {RoutePath} from '../lib/router';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onNavigate: (path: RoutePath) => void;
}

export function LegalPage({mode, onNavigate}: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <section className="bg-travertine-surface py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#A88038] hover:text-[#131F33] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Return to Home</span>
        </button>

        <div className="bg-[#FDFCF9] border border-[#E6DFD1] rounded-lg p-8 sm:p-12 space-y-6 shadow-[0_14px_34px_-18px_rgba(19,31,51,0.12)]">
          <div className="border-b border-[#EAE3D5] pb-6">
            <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#A88038]">
              {FIRM_INFO.fullName}
            </div>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#131F33]">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h1>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 text-[15px] leading-[1.75] text-[#4A5568]">
              <p>
                {FIRM_INFO.fullName}, {FIRM_INFO.descriptor} (&ldquo;JKA&rdquo;, &ldquo;we&rdquo;,
                &ldquo;our&rdquo;), respects the confidentiality of every visitor and client.
                Information submitted through our consultation enquiry form—including your name,
                organization, email address, telephone number, and enquiry details—is used solely
                to respond to your professional request and schedule consultations.
              </p>
              <p>
                We do not sell, rent, or distribute personal or corporate information to third
                parties for marketing purposes. Client records and financial documentation are
                handled in accordance with applicable Indian statutory requirements and the ethical
                confidentiality standards prescribed by the Institute of Chartered Accountants of
                India (ICAI).
              </p>
              <p>
                For questions regarding data submitted to our firm, please contact{' '}
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="font-semibold text-[#131F33] underline decoration-[#C49D52]"
                >
                  {FIRM_INFO.email}
                </a>{' '}
                or write to our office at {FIRM_INFO.address.full}.
              </p>
            </div>
          ) : (
            <div className="space-y-5 text-[15px] leading-[1.75] text-[#4A5568]">
              <p>
                The information presented on this website by {FIRM_INFO.fullName},{' '}
                {FIRM_INFO.descriptor}, is provided strictly for informational purposes regarding our
                practice areas and professional background. Viewing this website or submitting a
                consultation enquiry does not establish a Chartered Accountant–client engagement
                until a formal engagement letter is executed.
              </p>
              <p>
                Statutory audit, taxation, litigation representation, corporate compliance, and
                advisory mandates are governed by formal scope-of-work terms, applicable Indian
                statutes, and professional standards issued by ICAI.
              </p>
              <p>
                For formal engagement enquiries, please reach our Chennai office at{' '}
                {FIRM_INFO.address.full} or email{' '}
                <a
                  href={`mailto:${FIRM_INFO.email}`}
                  className="font-semibold text-[#131F33] underline decoration-[#C49D52]"
                >
                  {FIRM_INFO.email}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
