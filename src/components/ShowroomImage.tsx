import { useState } from 'react';
import { Armchair } from 'lucide-react';

interface ShowroomImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ShowroomImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = '',
  priority = false,
  fallbackTitle = 'Manhattan Furnitures',
}: ShowroomImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EAE3D8] text-[#242321]/70 p-6 text-center ${wrapperClassName}`}
        role="img"
        aria-label={alt}
      >
        <Armchair className="w-8 h-8 text-[#967653] mb-3" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-serif text-lg text-[#242321]">{fallbackTitle}</p>
        <p className="text-xs text-[#242321]/60 mt-1">Ahmedabad Showroom Showcase</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EAE3D8] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
