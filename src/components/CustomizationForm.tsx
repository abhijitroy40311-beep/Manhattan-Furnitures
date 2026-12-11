import { useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getCustomizationWhatsAppMessage,
  trackAnalyticsEvent,
  validateCustomizationForm,
  type CustomizationFormData,
  type ValidationErrors,
} from '../utils/showroomLogic';

const FURNITURE_CATEGORIES = [
  'Customizable Sofa',
  'Leather Recliner',
  'Wooden Sofa Set',
  'Dining Table & Chairs',
  'Bed / Bedroom Furniture',
  'Home Furnishings',
  'Complete Room Requirement',
];

const MATERIAL_OPTIONS = [
  'Fabric Upholstery',
  'Leather / Leatherette',
  'Solid Wood',
  'Wood & Upholstery Combination',
  'Marble / Stone Top Dining',
  'Open to Showroom Guidance',
];

const INITIAL_DATA: CustomizationFormData = {
  customerName: '',
  phone: '',
  category: '',
  material: '',
  colour: '',
  sizeRequirements: '',
  message: '',
};

interface SubmissionState {
  enquiryId: string;
  whatsappUrl: string;
}

export function CustomizationForm() {
  const [formData, setFormData] = useState<CustomizationFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<ValidationErrors<CustomizationFormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmissionState | null>(null);

  const handleChange = (field: keyof CustomizationFormData, value: string) => {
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

    const validationErrors = validateCustomizationForm(formData);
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
          type: 'customization',
          ...formData,
        }),
      });

      const payload = await response.json();
      if (!response.ok || !payload.ok) {
        if (payload.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors);
        }
        setServerError(
          payload.message || 'We could not submit your enquiry right now. Please try WhatsApp directly.'
        );
        return;
      }

      const whatsappUrl =
        payload.whatsappUrl || buildWhatsAppUrl(getCustomizationWhatsAppMessage(formData));

      trackAnalyticsEvent('customization_enquiry', {
        category: formData.category,
        material: formData.material || 'unspecified',
      });

      setSubmitted({
        enquiryId: payload.enquiryId,
        whatsappUrl,
      });
      setFormData(INITIAL_DATA);
      setErrors({});
    } catch {
      setServerError(
        'Connection interrupted before your enquiry could be recorded. You can retry or message us directly on WhatsApp.'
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
              Customization Enquiry Recorded · Reference {submitted.enquiryId}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-medium text-[#242321]">
              Continue Your Custom Consultation on WhatsApp
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#242321]/75">
              Your furniture preferences have been saved for our Ahmedabad showroom team. Use the
              button below to open WhatsApp with your complete customization brief prefilled for the
              fastest response.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={submitted.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackAnalyticsEvent('whatsapp_click', { placement: 'customization_confirmed_handoff' })
            }
            className="inline-flex items-center justify-center gap-2 bg-[#1E6B42] hover:bg-[#175433] text-white px-6 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Send Preferences on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="px-5 py-3.5 text-sm font-medium text-[#242321] border border-[#242321]/25 hover:bg-[#EAE3D8] transition-colors whitespace-nowrap"
          >
            Submit Another Requirement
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
      aria-label="Furniture customization enquiry form"
    >
      <div>
        <h3 className="font-serif text-3xl font-medium text-[#242321]">
          Share Your Customization Brief
        </h3>
        <p className="mt-1.5 text-sm text-[#242321]/70">
          Complete the details below to log your requirement and generate a prefilled WhatsApp
          enquiry for our showroom team.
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
          <label htmlFor="custom-name" className="block text-sm font-medium text-[#242321]">
            Customer Name <span className="text-[#967653]">*</span>
          </label>
          <input
            id="custom-name"
            name="customerName"
            type="text"
            required
            value={formData.customerName}
            onChange={(e) => handleChange('customerName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={errors.customerName ? 'custom-name-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
          {errors.customerName && (
            <p id="custom-name-error" className="mt-1.5 text-xs text-red-700">
              {errors.customerName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="custom-phone" className="block text-sm font-medium text-[#242321]">
            Phone / WhatsApp Number <span className="text-[#967653]">*</span>
          </label>
          <input
            id="custom-phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'custom-phone-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
          {errors.phone && (
            <p id="custom-phone-error" className="mt-1.5 text-xs text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="custom-category" className="block text-sm font-medium text-[#242321]">
            Furniture Category <span className="text-[#967653]">*</span>
          </label>
          <select
            id="custom-category"
            name="category"
            required
            value={formData.category}
            onChange={(e) => handleChange('category', e.target.value)}
            aria-invalid={Boolean(errors.category)}
            aria-describedby={errors.category ? 'custom-category-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] focus:border-[#967653]"
          >
            <option value="">Select furniture type</option>
            {FURNITURE_CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.category && (
            <p id="custom-category-error" className="mt-1.5 text-xs text-red-700">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="custom-material" className="block text-sm font-medium text-[#242321]">
            Preferred Material
          </label>
          <select
            id="custom-material"
            name="material"
            value={formData.material}
            onChange={(e) => handleChange('material', e.target.value)}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] focus:border-[#967653]"
          >
            <option value="">Select preferred material (optional)</option>
            {MATERIAL_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="custom-colour" className="block text-sm font-medium text-[#242321]">
            Colour Preference
          </label>
          <input
            id="custom-colour"
            name="colour"
            type="text"
            value={formData.colour}
            onChange={(e) => handleChange('colour', e.target.value)}
            placeholder="e.g., Warm Ivory, Taupe, Cognac, Espresso"
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
        </div>

        <div>
          <label htmlFor="custom-size" className="block text-sm font-medium text-[#242321]">
            Size or Space Requirements <span className="text-[#967653]">*</span>
          </label>
          <input
            id="custom-size"
            name="sizeRequirements"
            type="text"
            required
            value={formData.sizeRequirements}
            onChange={(e) => handleChange('sizeRequirements', e.target.value)}
            placeholder="e.g., L-shape 9 ft x 7 ft, or 6-seater dining space"
            aria-invalid={Boolean(errors.sizeRequirements)}
            aria-describedby={errors.sizeRequirements ? 'custom-size-error' : undefined}
            className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
          />
          {errors.sizeRequirements && (
            <p id="custom-size-error" className="mt-1.5 text-xs text-red-700">
              {errors.sizeRequirements}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="custom-message" className="block text-sm font-medium text-[#242321]">
          Additional Message
        </label>
        <textarea
          id="custom-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share seating preferences, room layout details, or questions for our showroom advisors."
          className="mt-2 w-full bg-[#F7F4EE]/50 border border-[#242321]/20 px-4 py-3 text-sm text-[#242321] placeholder:text-[#242321]/40 focus:border-[#967653]"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 bg-[#1E6B42] hover:bg-[#175433] disabled:opacity-60 text-white px-7 py-3.5 text-sm font-medium transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? 'Preparing Your Enquiry...' : 'Submit & Prepare WhatsApp Enquiry'}</span>
        </button>

        <p className="text-xs text-[#242321]/60">
          Direct WhatsApp: <span className="tabular-nums">+91 94281 01085</span>
        </p>
      </div>
    </form>
  );
}
