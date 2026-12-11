import { Info } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/catalog';
import { usePageSeo } from '../utils/seo';
import { GalleryGrid } from '../components/GalleryGrid';
import { CTASection } from '../components/CTASection';

export function GalleryPage() {
  usePageSeo({
    title: 'Showroom & Interior Gallery | Manhattan Furnitures Ahmedabad',
    description:
      'Browse living room inspiration, sofas, leather recliners, dining spaces, bedroom furniture, and soft furnishings curated by Manhattan Furnitures in Ahmedabad.',
    path: '/gallery',
  });

  return (
    <>
      <section className="bg-[#EAE3D8]/65 border-b border-[#242321]/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.14em] text-[#967653]">
            Visual Lookbook · Interior Inspiration
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#242321] leading-tight">
            Showroom &amp; Space Gallery
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#242321]/75 max-w-2xl">
            Explore living room layouts, sofa collections, leather recliners, dining spaces, and
            bedroom concepts. Click any photograph to inspect full-screen details.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 bg-white border border-[#242321]/10 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#242321]/75">
            <Info className="w-4 h-4 text-[#967653] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[#242321]">Illustrative Photography:</strong>{' '}
              The images below are editorial furniture visualizations representing our core product
              categories and can be replaced directly with live Ahmedabad showroom photography.
            </p>
          </div>

          <GalleryGrid photos={GALLERY_PHOTOS} />
        </div>
      </section>

      <CTASection
        headline="Inspired by a Look for Your Home?"
        description="Message us on WhatsApp with the style you prefer, or visit our SG Highway showroom to explore available pieces in person."
      />
    </>
  );
}
