import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SHOWROOM_IMAGES } from '../data/catalog';
import { usePageSeo } from '../utils/seo';
import { Reveal } from '../components/MotionPrimitives';
import { ShowroomImage } from '../components/ShowroomImage';
import { ShowroomLocation } from '../components/ShowroomLocation';
import { CTASection } from '../components/CTASection';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function AboutPage() {
  usePageSeo({
    title: 'About Us | Manhattan Furnitures Showroom, Ahmedabad',
    description:
      'Learn about Manhattan Furnitures in Satellite, Ahmedabad—our furniture collections, customization approach, showroom team, and SG Highway showroom experience.',
    path: '/about',
  });

  return (
    <>
      <section className="bg-[#EAE3D8]/65 border-b border-[#242321]/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.14em] text-[#967653]">
              About Manhattan Furnitures · Ahmedabad
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#242321] leading-tight">
              Thoughtful Furniture, Guided in Person.
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#242321]/80">
              Manhattan Furnitures is a furniture showroom and customized furniture retailer at
              Baleshwar Square on Sarkhej–Gandhinagar Highway, Opposite ISKCON Temple in Satellite,
              Ahmedabad.
            </p>
          </div>
        </div>
      </section>

      {/* Showroom Philosophy & Collections */}
      <section className="py-20 lg:py-24 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 min-h-[340px]">
              <ShowroomImage
                src={SHOWROOM_IMAGES.diningTable}
                alt="Contemporary dining room interior illustrating Manhattan Furnitures showroom curation"
                fallbackTitle="Manhattan Furnitures Ahmedabad"
                wrapperClassName="w-full h-full border border-[#242321]/10"
                className="w-full h-full object-cover"
              />
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#967653]">Our Collections</p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#242321] leading-tight">
                  Curated Categories for Every Living Space
                </h2>
              </div>

              <div className="space-y-4 text-base leading-relaxed text-[#242321]/80">
                <p>
                  Furnishing a home involves balancing proportion, seating comfort, and everyday
                  practicality. At our Satellite showroom, visitors can explore a wide spectrum of
                  residential furniture—including customizable sofas, leather recliners, wooden sofa
                  sets, dining tables, beds, bedroom furniture, and complementary home furnishings.
                </p>
                <p>
                  Whether you are updating a living room centerpiece or furnishing multiple rooms in
                  a new home in Ahmedabad, our showroom team focuses on clear, consultative guidance
                  rather than rushed decisions.
                </p>
              </div>

              <div className="pt-2 grid grid-cols-2 gap-3 text-sm text-[#242321]">
                {BUSINESS_INFO.services.map((service) => (
                  <div
                    key={service}
                    className="py-2.5 border-b border-[#242321]/10 text-[#242321]/85"
                  >
                    {service}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Customization Approach & Showroom Team */}
      <section className="py-20 lg:py-24 bg-[#EAE3D8]/55 border-y border-[#242321]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.14em] text-[#967653]">Customization Approach</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#242321] leading-tight">
                Adapting Designs Around Your Home
              </h2>
              <p className="text-base leading-relaxed text-[#242321]/80">
                Standard off-the-floor layouts do not always suit every room. Through our furniture
                customization service, customers can discuss seating dimensions, upholstery material
                directions, colour palettes, and room-specific requirements directly with our team
                before finalizing their selection.
              </p>
              <p className="text-base leading-relaxed text-[#242321]/80">
                We also coordinate delivery and onsite services to help ensure your selected pieces
                settle smoothly into your space.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/customization"
                  className="inline-flex items-center gap-2 bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Explore Customization</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  label="Ask About Custom Options"
                  variant="outline"
                  size="md"
                  eventParams={{ placement: 'about_page' }}
                />
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 bg-white border border-[#242321]/10 p-8 sm:p-10 space-y-6">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#967653]">Showroom Leadership</p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#242321]">
                  Meet Our Team
                </h3>
                <p className="mt-2 text-sm text-[#242321]/75">
                  Publicly listed representatives at Manhattan Furnitures, Ahmedabad.
                </p>
              </div>

              <div className="divide-y divide-[#242321]/10">
                {BUSINESS_INFO.representatives.map((rep) => (
                  <div key={rep.name} className="py-4 first:pt-2 last:pb-0">
                    <p className="font-serif text-2xl font-medium text-[#242321]">{rep.name}</p>
                    <p className="text-xs text-[#967653] mt-0.5">{rep.role}</p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-[#242321]/10 text-xs text-[#242321]/70">
                Showroom open {BUSINESS_INFO.hours.days},{' '}
                <span className="tabular-nums">{BUSINESS_INFO.hours.time}</span>.
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ShowroomLocation heading="Visit Our Satellite, Ahmedabad Showroom." />
      <CTASection
        headline="Ready to Experience Our Furniture in Person?"
        description="Stop by Baleshwar Square opposite ISKCON Temple or chat with our showroom team on WhatsApp."
      />
    </>
  );
}
