import { BUSINESS_INFO } from '../data/business';
import type { CategorySlug, ProductItem } from '../data/catalog';

export interface ContactFormData {
  fullName: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

export interface CustomizationFormData {
  customerName: string;
  phone: string;
  category: string;
  material: string;
  colour: string;
  sizeRequirements: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `${BUSINESS_INFO.whatsappBaseUrl}?text=${encoded}`;
}

export function getGeneralWhatsAppMessage(): string {
  return 'Hello Manhattan Furnitures, I visited your website and would like to know more about your furniture collections.';
}

export function getProductWhatsAppMessage(productName: string): string {
  return `Hello Manhattan Furnitures, I am interested in ${productName}. Could you please share its price, available options and customization details?`;
}

export function getCollectionWhatsAppMessage(collectionName: string): string {
  return `Hello Manhattan Furnitures, I visited your website and would like to explore your ${collectionName} collection and available options.`;
}

export function getCustomizationWhatsAppMessage(
  details?: Partial<CustomizationFormData>
): string {
  if (!details || (!details.category && !details.customerName && !details.material && !details.colour && !details.sizeRequirements)) {
    return 'Hello Manhattan Furnitures, I would like to discuss customized furniture for my home. Please guide me about the available options.';
  }

  const lines = [
    'Hello Manhattan Furnitures, I would like to discuss customized furniture for my home.',
  ];
  if (details.customerName?.trim()) lines.push(`Name: ${details.customerName.trim()}`);
  if (details.phone?.trim()) lines.push(`Phone: ${details.phone.trim()}`);
  if (details.category?.trim()) lines.push(`Furniture Type: ${details.category.trim()}`);
  if (details.sizeRequirements?.trim()) lines.push(`Size / Space: ${details.sizeRequirements.trim()}`);
  if (details.material?.trim()) lines.push(`Preferred Material: ${details.material.trim()}`);
  if (details.colour?.trim()) lines.push(`Colour Preference: ${details.colour.trim()}`);
  if (details.message?.trim()) lines.push(`Additional Details: ${details.message.trim()}`);
  lines.push('Please guide me about the available options.');

  return lines.join('\n');
}

export function getContactWhatsAppMessage(data: ContactFormData): string {
  const lines = [
    'Hello Manhattan Furnitures, I submitted an enquiry through your website.',
    `Name: ${data.fullName.trim()}`,
    `Phone: ${data.phone.trim()}`,
  ];
  if (data.email.trim()) lines.push(`Email: ${data.email.trim()}`);
  if (data.interest.trim()) lines.push(`Furniture Interest: ${data.interest.trim()}`);
  lines.push(`Message: ${data.message.trim()}`);
  return lines.join('\n');
}

export function filterCatalogProducts(
  products: ProductItem[],
  category: CategorySlug,
  searchQuery: string
): ProductItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchableText = [
      product.name,
      product.categoryLabel,
      product.shortDescription,
      product.description,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function isValidPhoneNumber(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function isValidOptionalEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateContactForm(
  data: ContactFormData
): ValidationErrors<ContactFormData> {
  const errors: ValidationErrors<ContactFormData> = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidPhoneNumber(data.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!isValidOptionalEmail(data.email)) {
    errors.email = 'Please enter a valid email address or leave this field blank.';
  }

  if (!data.interest.trim()) {
    errors.interest = 'Please select a furniture category or interest.';
  }

  if (data.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function validateCustomizationForm(
  data: CustomizationFormData
): ValidationErrors<CustomizationFormData> {
  const errors: ValidationErrors<CustomizationFormData> = {};

  if (data.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your name (at least 2 characters).';
  }

  if (!isValidPhoneNumber(data.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  if (!data.category.trim()) {
    errors.category = 'Please choose a furniture category.';
  }

  if (!data.sizeRequirements.trim()) {
    errors.sizeRequirements = 'Please describe your preferred size or room space.';
  }

  return errors;
}

export type AnalyticsEventName =
  | 'whatsapp_click'
  | 'phone_click'
  | 'directions_click'
  | 'product_view'
  | 'product_enquiry'
  | 'contact_form_submit'
  | 'customization_enquiry';

export function trackAnalyticsEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  const w = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  };

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  if (typeof w.gtag === 'function') {
    w.gtag('event', eventName, params);
  }
}
