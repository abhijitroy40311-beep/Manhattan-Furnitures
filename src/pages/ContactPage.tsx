import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { trackAnalyticsEvent } from '../utils/showroomLogic';
import { usePageSeo } from '../utils/seo';
import { Reveal } from '../components/MotionPrimitives';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function ContactPage() {
  usePageSeo({
    title: 'Contact & Visit Showroom | Manhattan Furnitures Ahmedabad',
    description:
      'Contact Manhattan Furnitures at Baleshwar Square, Opposite ISKCON Temple, SG Highway, Ahmedabad. Open daily 10:30 AM–8:30 PM. Call or WhatsApp +91 94281 01085.',
    path: '/contact',
  });

  return (
    <>
      <section className="bg-[#EAE3D8]/65 border-b border-[#242321]/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.14em] text-[#967653]">
            Contact &amp; Directions · Satellite, Ahmedabad
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#242321] leading-tight">
            Visit or Connect with Manhattan Furnitures.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#242321]/75 max-w-2xl">
            Stop by our showroom opposite ISKCON Temple on SG Highway, call us directly, or chat
            with our team on WhatsApp for pricing and customization enquiries.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Showroom Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#242321]/10 p-8 space-y-6">
                <h2 className="font-serif text-3xl font-medium text-[#242321]">
                  Showroom Information
                </h2>

                <div className="space-y-5 text-sm text-[#242321]/80">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#242321]">Address</p>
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
                    <Phone className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#242321]">Telephone &amp; WhatsApp</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        onClick={() =>
                          trackAnalyticsEvent('phone_click', { placement: 'contact_page' })
                        }
                        className="mt-1 block hover:text-[#967653] transition-colors tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#242321]">Opening Hours</p>
                      <p className="mt-1 tabular-nums">
                        {BUSINESS_INFO.hours.days}: {BUSINESS_INFO.hours.time}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#242321]/10 flex flex-col gap-3">
                  <WhatsAppButton
                    label="Chat on WhatsApp"
                    variant="primary"
                    size="md"
                    eventParams={{ placement: 'contact_page_primary' }}
                    className="w-full"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      onClick={() =>
                        trackAnalyticsEvent('phone_click', { placement: 'contact_page_cta' })
                      }
                      className="inline-flex items-center justify-center gap-2 border border-[#242321]/25 text-[#242321] hover:bg-[#EAE3D8] px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.links.googleMapsPlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackAnalyticsEvent('directions_click', { placement: 'contact_page_cta' })
                      }
                      className="inline-flex items-center justify-center gap-2 bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-4 py-3 text-sm font-medium transition-colors whitespace-nowrap"
                    >
                      <Navigation className="w-4 h-4" aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-[#EAE3D8]/60 border border-[#242321]/10 p-6 text-xs text-[#242321]/75 space-y-2">
                <p className="font-semibold text-[#242321]">Public Directory Profiles</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  <a
                    href={BUSINESS_INFO.links.googleMapsCid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#242321] underline underline-offset-4"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS_INFO.links.justdial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#242321] underline underline-offset-4"
                  >
                    <span>Justdial</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS_INFO.links.magicpin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#242321] underline underline-offset-4"
                  >
                    <span>Magicpin</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                  <a
                    href={BUSINESS_INFO.links.indiamart}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#242321] underline underline-offset-4"
                  >
                    <span>IndiaMART</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Interactive Map Section */}
          <Reveal className="mt-14 bg-white border border-[#242321]/10 p-3">
            <div className="w-full h-[380px] sm:h-[440px] bg-[#EAE3D8] overflow-hidden">
              <iframe
                title="Interactive Map — Manhattan Furnitures, Baleshwar Square, SG Highway, Ahmedabad"
                src={BUSINESS_INFO.links.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
