import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './MotionPrimitives';
import { WhatsAppButton } from './WhatsAppButton';

interface CTASectionProps {
  headline?: string;
  description?: string;
}

export function CTASection({
  headline = 'Looking for Furniture That Fits Your Home?',
  description = 'Explore our collections or speak with our team about your furniture requirements.',
}: CTASectionProps) {
  return (
    <section className="py-20 lg:py-24 bg-[#242321] text-[#F7F4EE]">
      <Reveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs tracking-[0.16em] text-[#A8957C]">
          Manhattan Furnitures · Opposite ISKCON Temple, SG Highway
        </p>
        <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-tight">
          {headline}
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#F7F4EE]/80 max-w-2xl mx-auto">
          {description}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <WhatsAppButton
            label="Chat on WhatsApp"
            variant="primary"
            size="lg"
            eventParams={{ placement: 'final_cta' }}
          />
          <Link
            to="/collections"
            className="inline-flex items-center justify-center gap-2 border border-[#F7F4EE]/45 hover:bg-[#F7F4EE] hover:text-[#242321] text-[#F7F4EE] px-7 py-3.5 text-sm font-medium tracking-wide transition-colors whitespace-nowrap"
          >
            <span>Explore Collections</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
