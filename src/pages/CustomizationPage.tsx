import { Phone, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SHOWROOM_IMAGES } from '../data/catalog';
import {
  getCustomizationWhatsAppMessage,
  trackAnalyticsEvent,
} from '../utils/showroomLogic';
import { usePageSeo } from '../utils/seo';
import { CustomizationForm } from '../components/CustomizationForm';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { ShowroomImage } from '../components/ShowroomImage';
import { WhatsAppButton } from '../components/WhatsAppButton';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Choose your furniture category',
    description:
      'Decide whether you are planning a custom sofa, leather recliner seating, wooden sofa set, dining table, bed, or coordinated room pieces.',
  },
  {
    step: '02',
    title: 'Share your preferences',
    description:
      'Send your room dimensions, preferred materials, colour tones, and functional needs through the brief below or via WhatsApp.',
  },
  {
    step: '03',
    title: 'Discuss available options with our team',
    description:
      'Our Ahmedabad showroom team walks you through current upholstery fabrics, finishes, sizing possibilities, and practical recommendations.',
  },
  {
    step: '04',
    title: 'Visit the showroom or request details',
    description:
      'Experience seating comfort and swatches in person at Baleshwar Square, SG Highway, or confirm details directly over WhatsApp.',
  },
];

export function CustomizationPage() {
  usePageSeo({
    title: 'Custom Furniture in Ahmedabad | Manhattan Furnitures',
    description:
      'Enquire about customized sofas, dining tables, beds, and living room furniture tailored to your home space at Manhattan Furnitures, Ahmedabad.',
    path: '/customization',
  });

  return (
    <>
      <section className="bg-[#242321] text-[#F7F4EE] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs tracking-[0.14em] text-[#A8957C]">
                Bespoke Showroom Consultations · Ahmedabad
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-tight">
                Create a Furniture Experience That Feels Like Yours.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#F7F4EE]/80 max-w-2xl">
                Share your space requirements, preferred materials, and colour palette with
                Manhattan Furnitures. Our showroom team guides you through available customization
                options for your home.
              </p>
              <div className="pt-2">
                <WhatsAppButton
                  label="Start Custom Chat on WhatsApp"
                  variant="primary"
                  size="lg"
                  message={getCustomizationWhatsAppMessage()}
                  eventName="customization_enquiry"
                  eventParams={{ placement: 'customization_hero' }}
                />
              </div>
            </div>

            <div className="lg:col-span-5 aspect-[4/3] border border-[#F7F4EE]/15 overflow-hidden">
              <ShowroomImage
                src={SHOWROOM_IMAGES.homeFurnishings}
                alt="Curated fabric, leather, and home furnishing swatches for custom furniture consultations"
                priority
                fallbackTitle="Customization Materials"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Enquiry Process */}
      <section className="py-16 lg:py-20 bg-[#EAE3D8]/55 border-b border-[#242321]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs tracking-[0.14em] text-[#967653]">How It Works</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
              The Customization Enquiry Process
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem
                key={item.step}
                className="bg-white border border-[#242321]/10 p-6 sm:p-7 flex flex-col"
              >
                <span className="font-serif text-3xl text-[#967653] tabular-nums">
                  {item.step}.
                </span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#242321] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#242321]/75">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Form + Showroom Consultation Info */}
      <section className="py-16 lg:py-24 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <CustomizationForm />
            </div>

            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-[#242321]/10 p-7 sm:p-8 space-y-5">
                <p className="text-xs tracking-[0.14em] text-[#967653]">
                  Prefer In-Person Guidance?
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#242321]">
                  Visit Our SG Highway Showroom
                </h2>
                <p className="text-sm leading-relaxed text-[#242321]/75">
                  Bring your room layout or inspiration photos to Baleshwar Square to inspect
                  upholstery textures and discuss sizing with our showroom team.
                </p>

                <div className="pt-4 border-t border-[#242321]/10 space-y-3 text-sm text-[#242321]/80">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                    <p>{BUSINESS_INFO.address.full}</p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-[#967653] shrink-0" aria-hidden="true" />
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      onClick={() =>
                        trackAnalyticsEvent('phone_click', { placement: 'customization_sidebar' })
                      }
                      className="hover:text-[#967653] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
