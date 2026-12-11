import { Link } from 'react-router-dom';
import { BUSINESS_INFO } from '../data/business';
import { usePageSeo } from '../utils/seo';

export function PrivacyPolicyPage() {
  usePageSeo({
    title: 'Privacy Policy | Manhattan Furnitures Ahmedabad',
    description:
      'Privacy Policy for the Manhattan Furnitures website covering enquiry details, WhatsApp communication, and showroom contact practices.',
    path: '/privacy-policy',
  });

  return (
    <section className="py-16 lg:py-24 bg-[#F7F4EE]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-[#242321]/10 pb-6">
          <p className="text-xs tracking-[0.14em] text-[#967653]">Legal Information</p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium text-[#242321]">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-[#242321]/65">
            Applies to enquiries submitted through the {BUSINESS_INFO.name} website.
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#242321]/80">
          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#242321]">
              1. Information You Provide
            </h2>
            <p>
              When you submit a contact or customization enquiry through this website, we collect
              the details you voluntarily enter—such as your name, phone number, optional email
              address, furniture category interest, room dimensions, and message—solely to respond
              to your furniture enquiry.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#242321]">
              2. How Your Information Is Used
            </h2>
            <p>
              Enquiry details are used by the {BUSINESS_INFO.name} showroom team to answer product
              and pricing questions, discuss furniture customization options, and assist with
              showroom visits or service requests in Ahmedabad. We do not sell your personal contact
              details to third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#242321]">
              3. WhatsApp &amp; External Services
            </h2>
            <p>
              Clicking a WhatsApp button or Google Maps link directs you to external services
              operated by WhatsApp or Google under their respective privacy policies. This website
              also embeds Google Maps for showroom directions.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#242321]">
              4. Analytics Configuration
            </h2>
            <p>
              Where configured by the business owner, website analytics (such as Google Analytics 4
              or Google Tag Manager) may measure aggregate page visits and enquiry actions (such as
              WhatsApp clicks, phone clicks, and form submissions) to improve visitor experience.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#242321]">
              5. Showroom Contact
            </h2>
            <p>
              For questions about your enquiry records or this policy, contact {BUSINESS_INFO.name}{' '}
              at {BUSINESS_INFO.address.full} or call{' '}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="underline underline-offset-4 text-[#242321] tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-[#242321]/10">
          <Link
            to="/"
            className="text-sm font-medium text-[#967653] hover:text-[#242321] transition-colors"
          >
            &larr; Return to Homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
