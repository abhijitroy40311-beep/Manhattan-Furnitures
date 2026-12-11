import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone, Clock } from 'lucide-react';
import { BUSINESS_INFO, MAIN_NAV_ITEMS } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import {
  buildWhatsAppUrl,
  getGeneralWhatsAppMessage,
  trackAnalyticsEvent,
} from '../utils/showroomLogic';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#242321] text-[#F7F4EE] border-t border-[#A8957C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block font-serif text-3xl font-semibold tracking-tight text-[#F7F4EE]"
            >
              {BUSINESS_INFO.name}
            </Link>
            <p className="text-sm leading-relaxed text-[#F7F4EE]/75 max-w-sm">
              {BUSINESS_INFO.shortDescription}
            </p>
            <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#A8957C]">
              <a
                href={BUSINESS_INFO.links.googleMapsCid}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackAnalyticsEvent('directions_click', { placement: 'footer' })}
                className="inline-flex items-center gap-1 hover:text-[#F7F4EE] transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.links.justdial}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F7F4EE] transition-colors"
              >
                <span>Justdial</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.links.magicpin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F7F4EE] transition-colors"
              >
                <span>Magicpin</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.links.indiamart}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F7F4EE] transition-colors"
              >
                <span>IndiaMART</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg font-medium text-[#F7F4EE] mb-4">Quick Links</h2>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/75">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-[#F7F4EE] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/privacy-policy"
                  className="hover:text-[#F7F4EE] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-lg font-medium text-[#F7F4EE] mb-4">
              Furniture Collections
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F7F4EE]/75">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to={`/collections?category=${category.slug}`}
                    className="hover:text-[#F7F4EE] transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-serif text-lg font-medium text-[#F7F4EE] mb-4">
              Ahmedabad Showroom
            </h2>
            <div className="flex items-start gap-3 text-sm text-[#F7F4EE]/80">
              <MapPin className="w-4 h-4 text-[#A8957C] shrink-0 mt-1" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {BUSINESS_INFO.address.line1}
                <br />
                {BUSINESS_INFO.address.line2}
                <br />
                {BUSINESS_INFO.address.line3}
              </address>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#F7F4EE]/80">
              <Clock className="w-4 h-4 text-[#A8957C] shrink-0 mt-1" aria-hidden="true" />
              <p className="tabular-nums">
                {BUSINESS_INFO.hours.days}: {BUSINESS_INFO.hours.time}
              </p>
            </div>
            <div className="flex items-start gap-3 text-sm text-[#F7F4EE]/80">
              <Phone className="w-4 h-4 text-[#A8957C] shrink-0 mt-1" aria-hidden="true" />
              <div className="space-y-1">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  onClick={() => trackAnalyticsEvent('phone_click', { placement: 'footer' })}
                  className="block hover:text-[#F7F4EE] transition-colors tabular-nums"
                >
                  Phone: {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppUrl(getGeneralWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackAnalyticsEvent('whatsapp_click', { placement: 'footer' })}
                  className="block text-[#A8957C] hover:text-[#F7F4EE] transition-colors tabular-nums"
                >
                  WhatsApp: {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F7F4EE]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F4EE]/60">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}, Ahmedabad. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#F7F4EE] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-[#F7F4EE] transition-colors">
              Visit Showroom
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
