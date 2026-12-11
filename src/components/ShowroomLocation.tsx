import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { trackAnalyticsEvent } from '../utils/showroomLogic';
import { Reveal } from './MotionPrimitives';
import { WhatsAppButton } from './WhatsAppButton';

interface ShowroomLocationProps {
  heading?: string;
  compactTopPadding?: boolean;
}

export function ShowroomLocation({
  heading = 'Experience Our Collections In Person.',
  compactTopPadding = false,
}: ShowroomLocationProps) {
  return (
    <section
      className={`${compactTopPadding ? 'py-12 lg:py-16' : 'py-20 lg:py-28'} bg-[#F7F4EE]`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-5 flex flex-col justify-between bg-white border border-[#242321]/10 p-8 sm:p-10">
            <div>
              <p className="text-xs tracking-[0.14em] text-[#967653]">
                Ahmedabad Flagship Showroom
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#242321] leading-tight">
                {heading}
              </h2>

              <div className="mt-8 space-y-6 text-sm text-[#242321]/80">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#242321]">{BUSINESS_INFO.name}</p>
                    <address className="not-italic mt-1 leading-relaxed">
                      {BUSINESS_INFO.address.line1}
                      <br />
                      {BUSINESS_INFO.address.line2}
                      <br />
                      {BUSINESS_INFO.address.line3}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#242321]">Showroom Hours</p>
                    <p className="mt-1 tabular-nums">
                      10:30 AM–8:30 PM, every day ({BUSINESS_INFO.hours.days})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#242321]">Phone &amp; WhatsApp</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      onClick={() =>
                        trackAnalyticsEvent('phone_click', { placement: 'showroom_location' })
                      }
                      className="mt-1 inline-block hover:text-[#967653] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-9 pt-6 border-t border-[#242321]/10 flex flex-col sm:flex-row lg:flex-col xl:flex-row flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.links.googleMapsPlace}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackAnalyticsEvent('directions_click', { placement: 'showroom_location' })
                }
                className="inline-flex items-center justify-center gap-2 bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                onClick={() =>
                  trackAnalyticsEvent('phone_click', { placement: 'showroom_location_cta' })
                }
                className="inline-flex items-center justify-center gap-2 border border-[#242321]/30 text-[#242321] hover:bg-[#EAE3D8] px-5 py-3 text-sm font-medium transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Showroom</span>
              </a>

              <WhatsAppButton
                label="WhatsApp Us"
                variant="primary"
                size="md"
                eventParams={{ placement: 'showroom_location' }}
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7 min-h-[360px] lg:min-h-[460px] bg-[#EAE3D8] border border-[#242321]/10 overflow-hidden flex flex-col">
            <iframe
              title="Manhattan Furnitures Showroom Location Map — Baleshwar Square, SG Highway, Ahmedabad"
              src={BUSINESS_INFO.links.googleMapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[360px] lg:min-h-[460px] border-0 flex-1"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
