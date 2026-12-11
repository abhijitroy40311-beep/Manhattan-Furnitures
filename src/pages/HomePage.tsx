import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import {
  CATALOG_PRODUCTS,
  HOME_FEATURED_COLLECTIONS,
  SHOWROOM_IMAGES,
} from '../data/catalog';
import {
  getCustomizationWhatsAppMessage,
} from '../utils/showroomLogic';
import { usePageSeo } from '../utils/seo';
import { Hero } from '../components/Hero';
import { CollectionCard } from '../components/CollectionCard';
import { ProductCard } from '../components/ProductCard';
import { ReviewSection } from '../components/ReviewSection';
import { ShowroomLocation } from '../components/ShowroomLocation';
import { CTASection } from '../components/CTASection';
import { ShowroomImage } from '../components/ShowroomImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Multiple Furniture Categories',
    description:
      'Explore sofas, leather recliners, wooden sofa sets, dining tables, beds, bedroom pieces, and home furnishings under one roof.',
  },
  {
    index: '02',
    title: 'Customization Options',
    description:
      'Discuss sizing, seating configurations, material preferences, and colour tones tailored to the layout of your home.',
  },
  {
    index: '03',
    title: 'Furniture for Different Home Spaces',
    description:
      'Coordinated designs spanning formal living rooms, family lounges, dining areas, master bedrooms, and accent corners.',
  },
  {
    index: '04',
    title: 'In-Person Showroom Experience',
    description:
      'Visit our SG Highway showroom opposite ISKCON Temple to experience seating comfort, materials, and finishes firsthand.',
  },
  {
    index: '05',
    title: 'Delivery & Onsite Services',
    description:
      'Support from showroom selection through delivery and onsite setup—speak with our team for service details in Ahmedabad.',
  },
];

export function HomePage() {
  usePageSeo({
    title: 'Manhattan Furnitures | Luxury Furniture Showroom in Ahmedabad',
    description:
      'Discover customizable sofas, leather recliners, wooden sofa sets, dining tables, beds and home furnishings at Manhattan Furnitures, SG Highway, Ahmedabad.',
    path: '/',
  });

  const featuredProducts = CATALOG_PRODUCTS.filter((p) => p.featuredOnHome);

  const [quickCustom, setQuickCustom] = useState({
    category: 'Customizable Sofa',
    sizeRequirements: '',
    material: 'Fabric Upholstery',
    colour: '',
    message: '',
  });

  return (
    <>
      <Hero />

      {/* Featured Collections */}
      <section className="py-20 lg:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.14em] text-[#967653]">
                Curated Categories · Ahmedabad Showroom
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#242321] leading-tight">
                Featured Furniture Collections
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#242321] hover:text-[#967653] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {HOME_FEATURED_COLLECTIONS.map((collection) => (
              <StaggerItem key={collection.slug}>
                <CollectionCard collection={collection} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Brand Introduction */}
      <section className="py-20 lg:py-28 bg-[#EAE3D8]/65 border-y border-[#242321]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <Reveal className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.14em] text-[#967653]">
                About Manhattan Furnitures
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#242321] leading-tight">
                Discover Better Living with Manhattan Furnitures.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#242321]/80 max-w-xl">
                <p>
                  Located at Baleshwar Square on Sarkhej–Gandhinagar Highway opposite ISKCON Temple,
                  Manhattan Furnitures is an Ahmedabad showroom dedicated to helping homeowners
                  select refined, well-proportioned furniture for every room.
                </p>
                <p>
                  From customizable sofas and plush leather recliners to wooden sofa sets, dining
                  tables, beds, and soft home furnishings, our team works closely with visitors to
                  match seating comfort, aesthetics, and spatial requirements.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#242321]/15 grid grid-cols-2 gap-6 max-w-md">
                <div>
                  <p className="text-xs text-[#242321]/60">Location</p>
                  <p className="mt-1 text-sm font-medium text-[#242321]">
                    Opposite ISKCON Temple, SG Highway
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#242321]/60">Showroom Hours</p>
                  <p className="mt-1 text-sm font-medium text-[#242321] tabular-nums">
                    {BUSINESS_INFO.hours.time} Daily
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-6 py-3 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>About Our Showroom</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <WhatsAppButton
                  label="Speak with Our Team"
                  variant="outline"
                  size="md"
                  eventParams={{ placement: 'brand_intro' }}
                />
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6 min-h-[340px]">
              <ShowroomImage
                src={SHOWROOM_IMAGES.woodenSofa}
                alt="Handcrafted wooden sofa set and matching armchair styled inside a sunlit living space"
                fallbackTitle="Manhattan Furnitures Showroom"
                wrapperClassName="w-full h-full border border-[#242321]/10"
                className="w-full h-full object-cover"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 lg:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.14em] text-[#967653]">
                Editorial Showcase · Price on Request
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#242321] leading-tight">
                Featured Showroom Pieces
              </h2>
              <p className="mt-3 text-sm text-[#242321]/70">
                Sample showcase concepts illustrating our key furniture categories. Enquire on
                WhatsApp for current showroom availability, pricing, and customization details.
              </p>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#242321] hover:text-[#967653] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse All Designs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {featuredProducts.map((product) => (
              <StaggerItem key={product.id}>
                <ProductCard product={product} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Customization Section */}
      <section className="py-20 lg:py-28 bg-[#242321] text-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#A8957C]">
                  Tailored Furniture Enquiries
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-tight">
                  Your Space. Your Style. Your Furniture.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#F7F4EE]/80">
                  Every home has distinct proportions and daily routines. Share your furniture type,
                  space dimensions, preferred material, and colour direction to discuss available
                  customization options directly with our Ahmedabad showroom team.
                </p>
              </div>

              <div className="aspect-[4/3] border border-[#F7F4EE]/15 overflow-hidden">
                <ShowroomImage
                  src={SHOWROOM_IMAGES.homeFurnishings}
                  alt="Curated upholstery fabrics, leather samples, and textured home furnishing swatches"
                  fallbackTitle="Material & Colour Swatches"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#2E2C29] border border-[#F7F4EE]/12 p-8 sm:p-10 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                    Build Your Custom Enquiry Message
                  </h3>
                  <p className="mt-1.5 text-sm text-[#F7F4EE]/70">
                    Select your preferences below—your choices will automatically prefill your
                    WhatsApp message to our showroom advisors.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="home-custom-type" className="block text-xs text-[#EAE3D8]/85">
                      Preferred Furniture Type
                    </label>
                    <select
                      id="home-custom-type"
                      value={quickCustom.category}
                      onChange={(e) =>
                        setQuickCustom((prev) => ({ ...prev, category: e.target.value }))
                      }
                      className="mt-2 w-full bg-[#242321] border border-[#F7F4EE]/20 px-4 py-3 text-sm text-[#F7F4EE] focus:border-[#A8957C]"
                    >
                      <option value="Customizable Sofa">Customizable Sofa</option>
                      <option value="Leather Recliner">Leather Recliner</option>
                      <option value="Wooden Sofa Set">Wooden Sofa Set</option>
                      <option value="Dining Table & Chairs">Dining Table &amp; Chairs</option>
                      <option value="Bed & Bedroom Furniture">Bed &amp; Bedroom Furniture</option>
                      <option value="Home Furnishings">Home Furnishings</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-custom-size" className="block text-xs text-[#EAE3D8]/85">
                      Size or Space Requirements
                    </label>
                    <input
                      id="home-custom-size"
                      type="text"
                      value={quickCustom.sizeRequirements}
                      onChange={(e) =>
                        setQuickCustom((prev) => ({ ...prev, sizeRequirements: e.target.value }))
                      }
                      placeholder="e.g., 9 ft x 7 ft living room"
                      className="mt-2 w-full bg-[#242321] border border-[#F7F4EE]/20 px-4 py-3 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/35 focus:border-[#A8957C]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="home-custom-material"
                      className="block text-xs text-[#EAE3D8]/85"
                    >
                      Preferred Material
                    </label>
                    <select
                      id="home-custom-material"
                      value={quickCustom.material}
                      onChange={(e) =>
                        setQuickCustom((prev) => ({ ...prev, material: e.target.value }))
                      }
                      className="mt-2 w-full bg-[#242321] border border-[#F7F4EE]/20 px-4 py-3 text-sm text-[#F7F4EE] focus:border-[#A8957C]"
                    >
                      <option value="Fabric Upholstery">Fabric Upholstery</option>
                      <option value="Leather / Leatherette">Leather / Leatherette</option>
                      <option value="Solid Wood">Solid Wood</option>
                      <option value="Marble / Stone Top">Marble / Stone Top</option>
                      <option value="Open to Guidance">Open to Showroom Guidance</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="home-custom-colour" className="block text-xs text-[#EAE3D8]/85">
                      Colour Preference
                    </label>
                    <input
                      id="home-custom-colour"
                      type="text"
                      value={quickCustom.colour}
                      onChange={(e) =>
                        setQuickCustom((prev) => ({ ...prev, colour: e.target.value }))
                      }
                      placeholder="e.g., Warm Ivory, Taupe, Cognac"
                      className="mt-2 w-full bg-[#242321] border border-[#F7F4EE]/20 px-4 py-3 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/35 focus:border-[#A8957C]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="home-custom-notes" className="block text-xs text-[#EAE3D8]/85">
                    Additional Requirements
                  </label>
                  <textarea
                    id="home-custom-notes"
                    rows={3}
                    value={quickCustom.message}
                    onChange={(e) =>
                      setQuickCustom((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Any layout details, seating count, or questions for our team..."
                    className="mt-2 w-full bg-[#242321] border border-[#F7F4EE]/20 px-4 py-3 text-sm text-[#F7F4EE] placeholder:text-[#F7F4EE]/35 focus:border-[#A8957C]"
                  />
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F7F4EE]/12 flex flex-wrap items-center justify-between gap-4">
                <WhatsAppButton
                  label="Discuss Your Custom Furniture"
                  variant="primary"
                  size="lg"
                  message={getCustomizationWhatsAppMessage(quickCustom)}
                  eventName="customization_enquiry"
                  eventParams={{ placement: 'homepage_customization_builder' }}
                />

                <Link
                  to="/customization"
                  className="inline-flex items-center gap-1.5 text-sm text-[#EAE3D8] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Full Customization Guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Manhattan Furnitures */}
      <section className="py-20 lg:py-28 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.14em] text-[#967653]">
              The Showroom Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#242321] leading-tight">
              Why Choose Manhattan Furnitures
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <StaggerItem
                key={item.index}
                className="bg-white border border-[#242321]/10 p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-3xl text-[#967653] tabular-nums">
                    {item.index}.
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#242321]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#242321]/75">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}

            <StaggerItem className="bg-[#EAE3D8]/75 border border-[#242321]/10 p-8 flex flex-col justify-between">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#967653]">Plan Your Visit</p>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#242321]">
                  Open Every Day in Satellite, Ahmedabad
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#242321]/75">
                  Visit Baleshwar Square opposite ISKCON Temple between 10:30 AM and 8:30 PM, or
                  message us on WhatsApp before stopping by.
                </p>
              </div>
              <div className="mt-6 pt-4">
                <WhatsAppButton
                  label="Message Showroom Team"
                  variant="dark"
                  size="sm"
                  eventParams={{ placement: 'why_choose_card' }}
                />
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <ReviewSection />
      <ShowroomLocation />
      <CTASection />
    </>
  );
}
