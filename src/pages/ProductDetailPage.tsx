import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Info, Phone, Sliders } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { CATALOG_PRODUCTS } from '../data/catalog';
import {
  getProductWhatsAppMessage,
  trackAnalyticsEvent,
} from '../utils/showroomLogic';
import { usePageSeo } from '../utils/seo';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { ShowroomImage } from '../components/ShowroomImage';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = CATALOG_PRODUCTS.find((item) => item.slug === slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  usePageSeo({
    title: product
      ? `${product.name} | Manhattan Furnitures Ahmedabad`
      : 'Design Not Found | Manhattan Furnitures',
    description: product
      ? `${product.shortDescription} Request price and customization details from Manhattan Furnitures, Ahmedabad.`
      : 'Explore sofas, leather recliners, dining tables, and bedroom furniture at Manhattan Furnitures, Ahmedabad.',
    path: slug ? `/collections/${slug}` : '/collections',
  });

  useEffect(() => {
    setActiveImageIndex(0);
    if (product) {
      trackAnalyticsEvent('product_view', {
        product_id: product.id,
        product_name: product.name,
        category: product.category,
      });
    }
  }, [product]);

  if (!product) {
    return (
      <section className="py-24 bg-[#F7F4EE]">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
          <p className="text-xs tracking-[0.14em] text-[#967653]">Catalogue</p>
          <h1 className="font-serif text-4xl font-medium text-[#242321]">
            Furniture Design Not Found
          </h1>
          <p className="text-sm text-[#242321]/75">
            The showcase listing you are looking for may have moved. Browse all collections or
            message our showroom team directly on WhatsApp.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              to="/collections"
              className="bg-[#242321] text-[#F7F4EE] px-6 py-3 text-sm font-medium hover:bg-[#3A3835] transition-colors"
            >
              Back to Collections
            </Link>
            <WhatsAppButton label="Enquire on WhatsApp" variant="primary" size="md" />
          </div>
        </div>
      </section>
    );
  }

  const relatedProducts = CATALOG_PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category
  ).concat(
    CATALOG_PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category
    )
  ).slice(0, 3);

  const activeGalleryPhoto = product.gallery[activeImageIndex] || product.gallery[0];

  return (
    <>
      <section className="py-8 lg:py-12 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#242321]/65">
            <Link to="/" className="hover:text-[#242321] transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/collections" className="hover:text-[#242321] transition-colors">
              Collections
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              to={`/collections?category=${product.category}`}
              className="hover:text-[#242321] transition-colors"
            >
              {product.categoryLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#242321]">{product.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Sticky Gallery Column */}
            <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
              <div className="aspect-[4/3] bg-white border border-[#242321]/10 overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`${product.id}-photo-${activeImageIndex}`}
                    initial={{ opacity: 0, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.32, ease: LUXURY_EASE }}
                    className="w-full h-full"
                  >
                    <ShowroomImage
                      src={activeGalleryPhoto.src}
                      alt={activeGalleryPhoto.alt}
                      priority
                      fallbackTitle={product.name}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {product.gallery.length > 1 && (
                <div className="flex items-center gap-3">
                  {product.gallery.map((photo, index) => (
                    <button
                      key={`${product.id}-thumb-${index}`}
                      type="button"
                      onClick={() => setActiveImageIndex(index)}
                      aria-label={`View image ${index + 1} of ${product.name}`}
                      aria-pressed={activeImageIndex === index}
                      className={`w-24 aspect-[4/3] overflow-hidden border transition-opacity ${
                        activeImageIndex === index
                          ? 'border-[#242321] opacity-100'
                          : 'border-[#242321]/15 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Contiguous Enquiry Module */}
            <div className="lg:col-span-5 bg-white border border-[#242321]/10 p-6 sm:p-8 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#967653]">
                  <span>{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#242321]/65">Sample Catalogue Preview</span>
                </div>

                <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#242321] leading-tight">
                  {product.name}
                </h1>

                <p className="mt-4 text-lg font-medium text-[#242321]">Price on request</p>
              </div>

              <p className="text-sm leading-relaxed text-[#242321]/80">{product.description}</p>

              <div className="pt-5 border-t border-[#242321]/10 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Sliders className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#242321]">Customization Availability</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#242321]/75">
                      {product.customizationSummary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#967653] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#242321]">
                      Materials, Colours &amp; Dimensions
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#242321]/75">
                      {product.verifiedDetailsNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-[#F7F4EE] border border-[#242321]/10 p-4 text-xs leading-relaxed text-[#242321]/75">
                {product.availabilityNote}. This listing is an illustrative demonstration concept
                and does not imply confirmed live showroom stock.
              </div>

              <div className="space-y-3 pt-2">
                <WhatsAppButton
                  label="Enquire on WhatsApp"
                  variant="primary"
                  size="lg"
                  message={getProductWhatsAppMessage(product.name)}
                  eventName="product_enquiry"
                  eventParams={{
                    product_id: product.id,
                    product_name: product.name,
                    category: product.category,
                    placement: 'product_detail',
                  }}
                  className="w-full"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    onClick={() =>
                      trackAnalyticsEvent('phone_click', {
                        placement: 'product_detail',
                        product_id: product.id,
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 border border-[#242321]/25 text-[#242321] hover:bg-[#EAE3D8] px-4 py-3 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Call Showroom</span>
                  </a>

                  <Link
                    to="/customization"
                    className="inline-flex items-center justify-center gap-2 border border-[#242321]/25 text-[#242321] hover:bg-[#EAE3D8] px-4 py-3 text-xs font-medium transition-colors whitespace-nowrap"
                  >
                    <span>Custom Enquiry Form</span>
                  </Link>
                </div>
              </div>

              <div className="pt-4 border-t border-[#242321]/10">
                <Link
                  to="/collections"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#242321]/75 hover:text-[#242321] transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to All Collections</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 lg:py-20 bg-[#EAE3D8]/50 border-t border-[#242321]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs tracking-[0.14em] text-[#967653]">Continue Exploring</p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#242321]">
              Related Furniture Designs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
