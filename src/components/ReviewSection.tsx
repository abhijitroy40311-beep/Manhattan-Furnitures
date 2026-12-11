import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { trackAnalyticsEvent } from '../utils/showroomLogic';
import { Reveal } from './MotionPrimitives';

export function ReviewSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#EAE3D8]/60 border-y border-[#242321]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-4">
            <p className="text-xs tracking-[0.14em] text-[#967653]">
              Google Business Profile · Ahmedabad
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#242321] leading-tight">
              Trusted by Home Furnishers Across Ahmedabad.
            </h2>
            <p className="text-base leading-relaxed text-[#242321]/75 max-w-xl">
              Explore verified customer ratings and visitor feedback directly on our public Google
              Business Profile listing before planning your showroom visit.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="bg-white border border-[#242321]/10 p-8 sm:p-10 space-y-6">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#242321]/10 pb-6">
                <div>
                  <p className="text-xs text-[#242321]/60">Google Rating</p>
                  <p className="mt-1 font-serif text-5xl font-semibold text-[#242321] tabular-nums">
                    {BUSINESS_INFO.googleRating.score}
                    <span className="text-2xl text-[#242321]/45">
                      /{BUSINESS_INFO.googleRating.outOf}
                    </span>
                  </p>
                </div>

                <div className="text-right">
                  <div className="flex items-center justify-end gap-1 text-[#967653]" aria-label="4.4 out of 5 stars">
                    {[1, 2, 3, 4].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-[#967653]" aria-hidden="true" />
                    ))}
                    <Star className="w-4 h-4 fill-[#967653]/45" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#242321] tabular-nums">
                    {BUSINESS_INFO.googleRating.reviewCount} Reviews
                  </p>
                  <p className="text-xs text-[#242321]/60">
                    {BUSINESS_INFO.googleRating.sourceLabel}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#242321]/65">
                  To ensure authenticity, customer reviews are linked directly to our verified
                  Google Maps listing rather than reproduced as unverified excerpts.
                </p>

                <a
                  href={BUSINESS_INFO.links.googleMapsCid}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackAnalyticsEvent('directions_click', {
                      placement: 'review_section_google_listing',
                    })
                  }
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>View Google Maps Listing</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
