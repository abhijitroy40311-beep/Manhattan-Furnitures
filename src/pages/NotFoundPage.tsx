import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageSeo } from '../utils/seo';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found | Manhattan Furnitures Ahmedabad',
    description: 'The requested page could not be found on the Manhattan Furnitures website.',
    path: '/404',
  });

  return (
    <section className="py-24 lg:py-32 bg-[#F7F4EE]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-xs tracking-[0.16em] text-[#967653] tabular-nums">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#242321]">
          We Could Not Find That Page
        </h1>
        <p className="text-base text-[#242321]/75">
          The page you requested may have moved or is no longer available. Explore our furniture
          collections or connect directly with our Ahmedabad showroom.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-6 py-3 text-sm font-medium transition-colors"
          >
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 border border-[#242321]/25 hover:bg-[#EAE3D8] text-[#242321] px-6 py-3 text-sm font-medium transition-colors"
          >
            <span>Explore Collections</span>
          </Link>
          <WhatsAppButton label="WhatsApp Us" variant="primary" size="md" />
        </div>
      </div>
    </section>
  );
}
