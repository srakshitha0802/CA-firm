import {ExternalLink, Mail, MapPin, Phone} from 'lucide-react';
import {GuillocheBackdrop, WaveDivider} from '../components/ArchitecturalWaves';
import {ConsultationForm} from '../components/ConsultationForm';
import {SectionHeading} from '../components/SectionHeading';
import {FIRM_ASSETS, FIRM_INFO} from '../data/firmData';

interface ContactPageProps {
  defaultService?: string;
}

export function ContactPage({defaultService}: ContactPageProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    FIRM_INFO.address.mapsQuery,
  )}`;

  return (
    <div>
      <section className="relative bg-navy-textured text-white py-14 sm:py-20 overflow-hidden">
        <GuillocheBackdrop variant="navy" />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <SectionHeading
            theme="dark"
            kicker="Get in Touch"
            title="Reach Our Chennai Practice"
            description="Connect with Jitender Khushi and Associates for statutory audit, taxation, GST/Income Tax litigation, corporate compliance, or business advisory."
          />
        </div>
      </section>

      <WaveDivider fromColor="#07172D" toColor="#F8F2E9" />

      <section className="relative bg-ivory-textured py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Verified Contact Details & Office Location */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#07172D] text-white border border-[#D9A15B]/30 rounded-sm p-6 sm:p-8 space-y-6">
                <div>
                  <div className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D9A15B]">
                    {FIRM_INFO.descriptor}
                  </div>
                  <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                    {FIRM_INFO.fullName}
                  </h2>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D9A15B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D9A15B]">
                      Office Address
                    </div>
                    <address className="not-italic mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
                      {FIRM_INFO.address.line1}
                      <br />
                      {FIRM_INFO.address.line2}
                    </address>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D9A15B] hover:text-white transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D9A15B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D9A15B]">
                      Telephone
                    </div>
                    <div className="mt-1.5 flex flex-col gap-1.5 text-sm text-[#E2E8F0] tabular-nums">
                      {FIRM_INFO.phones.map((phone) => (
                        <a
                          key={phone.raw}
                          href={`tel:+91${phone.raw}`}
                          className="hover:text-[#D9A15B] transition-colors"
                        >
                          +91 {phone.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#D9A15B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D9A15B]">
                      Email
                    </div>
                    <a
                      href={`mailto:${FIRM_INFO.email}`}
                      className="mt-1.5 block text-sm text-[#E2E8F0] hover:text-[#D9A15B] transition-colors break-all"
                    >
                      {FIRM_INFO.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Architectural Office Preview */}
              <div className="relative rounded-sm overflow-hidden border border-[#07172D]/15 bg-[#102744]">
                <img
                  src={FIRM_ASSETS.contactChennai}
                  alt="Chennai business district architectural skyline"
                  referrerPolicy="no-referrer"
                  className="w-full h-52 object-cover"
                />
                <div className="bg-white p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white border border-[#07172D]/10 rounded-sm p-1 w-14 h-12 flex items-center justify-center shrink-0">
                      <img
                        src={FIRM_ASSETS.caIndiaEmblem}
                        alt="CA India Emblem"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-[#07172D]">
                        Choolai, Chennai – 600112
                      </div>
                      <div className="text-xs text-[#475569]">{FIRM_INFO.motto}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Validated Consultation Form */}
            <div className="lg:col-span-7">
              <ConsultationForm defaultService={defaultService} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
