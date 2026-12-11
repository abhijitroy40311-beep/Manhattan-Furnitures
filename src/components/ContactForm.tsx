import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getContactWhatsAppMessage,
  trackAnalyticsEvent,
  validateContactForm,
  type ContactFormData,
  type ValidationErrors,
} from '../utils/showroomLogic';

const INTEREST_OPTIONS = [
  'Sofa Sets & Sectionals',
  'Leather Recliners',
  'Wooden Sofa Sets',
  'Dining Tables',
  'Beds & Bedroom Furniture',
  'Home Furnishings',
  'Customized Furniture',
  'Showroom Visit / General Enquiry',
];

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  phone: '',
  email: '',
  interest: '',
  message: '',
};

interface ContactSubmissionResult {
  enquiryId: string;
  whatsappUrl: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ValidationErrors<ContactFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ContactSubmissionResult | null>(null);

  const handleChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);

    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          ...formData,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors);
        }
        setServerError(
          payload.message || 'Unable to submit your enquiry right now. Please contact us on WhatsApp or by phone.'
        );
        return;
      }

      const whatsappUrl =
        payload.whatsappUrl || buildWhatsAppUrl(getContactWhatsAppMessage(formData));

      trackAnalyticsEvent('contact_form_submit', {
        interest: formData.interest,
      });

      setSubmitted({
        enquiryId: payload.enquiryId,
        whatsappUrl,
      });
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch {
      setServerError(
        'Network error while sending your enquiry. Please try again or reach our showroom directly on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#242321]/15 p-8 sm:p-10 space-y-6"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#1E6B42] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs tracking-[0.14em] text-[#1E6B42] font-medium">
              Enquiry Received · Reference {submitted.enquiryId}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#242321]">
              Thank You for Reaching Out
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#242321]/75">
              Your enquiry has been recorded by our showroom server. If you prefer an immediate
              conversation with our Ahmedabad showroom team, continue directly on WhatsApp with your
              message prefilled.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackAnalyticsEvent('whatsapp_click', { placement: 'contact_confirmed_handoff' })
            }
            className="inline-flex items-center justify-center gap-2 bg-[#1E6B42] hover:bg-[#175433] text-white px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="px-5 py-3.5 text-sm font-medium text-[#242321] border border-[#242321]/25 hover:bg-[#EAE3D8] transition-colors whitespace-nowrap"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#242321]/10 p-8 sm:p-10 space-y-6"
      aria-label="Showroom contact enquiry form"
    >
      <div>
        <h2 className="font-serif text-3xl font-medium text-[#242321]">Send an Enquiry</h2>
        <p className="mt-1.5 text-sm text-[#242321]/70">
          Ask about product pricing, showroom availability, or schedule a visit to Baleshwar Square.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-900 p-4 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-[#242321]">
            Full Name <span className="text-[#967653]">*</span>
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            required
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
          {errors.fullName && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-red-700">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-[#242321]">
            Phone Number <span className="text-[#967653]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1.5 text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-[#242321]">
            Email Address <span className="text-xs font-normal text-[#242321]/50">(Optional)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-interest" className="block text-sm font-medium text-[#242321]">
            Furniture Interest <span className="text-[#967653]">*</span>
          </label>
          <select
            id="contact-interest"
            name="interest"
            required
            value={formData.interest}
            onChange={(e) => handleChange('interest', e.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={errors.interest ? 'contact-interest-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] focus:border-[#967653]"
          >
            <option value="">Select furniture interest</option>
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p id="contact-interest-error" className="mt-1.5 text-xs text-red-700">
              {errors.interest}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#242321]">
          Message <span className="text-[#967653]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Tell us about the furniture pieces or room space you are planning."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#242321] hover:bg-[#3A3835] disabled:opacity-60 text-[#F7F4EE] px-7 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}</span>
        </button>
      </div>
    </form>
  );
}
