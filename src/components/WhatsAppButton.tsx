import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getGeneralWhatsAppMessage,
  trackAnalyticsEvent,
  type AnalyticsEventName,
} from '../utils/showroomLogic';

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: 'primary' | 'dark' | 'outline' | 'subtle' | 'floating';
  size?: 'sm' | 'md' | 'lg';
  eventName?: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean>;
  className?: string;
  ariaLabel?: string;
}

export function WhatsAppButton({
  message = getGeneralWhatsAppMessage(),
  label = 'Enquire on WhatsApp',
  variant = 'primary',
  size = 'md',
  eventName = 'whatsapp_click',
  eventParams = {},
  className = '',
  ariaLabel,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const handleClick = () => {
    trackAnalyticsEvent(eventName, {
      label,
      ...eventParams,
    });
    if (eventName !== 'whatsapp_click') {
      trackAnalyticsEvent('whatsapp_click', {
        source_event: eventName,
        label,
        ...eventParams,
      });
    }
  };

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        aria-label={ariaLabel || 'Chat with Manhattan Furnitures on WhatsApp'}
        className={`fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 bg-[#1E6B42] hover:bg-[#175433] text-white px-3.5 py-2.5 text-xs font-medium shadow-md transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 ${className}`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden md:inline">WhatsApp</span>
      </a>
    );
  }

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3.5 text-sm',
  }[size];

  const variantStyles = {
    primary: 'bg-[#1E6B42] hover:bg-[#175433] text-white border border-transparent',
    dark: 'bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] border border-transparent',
    outline:
      'bg-transparent hover:bg-[#242321] text-[#242321] hover:text-[#F7F4EE] border border-[#242321]/30',
    subtle:
      'bg-[#EAE3D8] hover:bg-[#242321] text-[#242321] hover:text-[#F7F4EE] border border-transparent',
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${sizeStyles} ${variantStyles} ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
