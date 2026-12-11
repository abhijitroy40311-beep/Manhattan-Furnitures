import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/catalog';
import { LUXURY_EASE } from './MotionPrimitives';
import { ShowroomImage } from './ShowroomImage';

interface GalleryGridProps {
  photos: GalleryPhoto[];
}

const GALLERY_FILTERS = [
  'All Spaces',
  'Living Rooms',
  'Sofas',
  'Recliners',
  'Dining Spaces',
  'Bedrooms',
  'Furnishings',
] as const;

export function GalleryGrid({ photos }: GalleryGridProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof GALLERY_FILTERS)[number]>('All Spaces');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);

  const visiblePhotos =
    activeFilter === 'All Spaces'
      ? photos
      : photos.filter((photo) => photo.category === activeFilter);

  const stepPhoto = (delta: 1 | -1) => {
    setSlideDirection(delta);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + delta + visiblePhotos.length) % visiblePhotos.length
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSlideDirection(1);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSlideDirection(-1);
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter gallery by interior space"
        className="flex flex-wrap items-center gap-2 border-b border-[#242321]/10 pb-6"
      >
        {GALLERY_FILTERS.map((category) => {
          const isActive = activeFilter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveFilter(category);
                setLightboxIndex(null);
              }}
              className={`relative px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'text-[#F7F4EE]'
                  : 'bg-[#EAE3D8]/70 text-[#242321]/80 hover:bg-[#EAE3D8] hover:text-[#242321]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-active-tab"
                  transition={{ duration: 0.3, ease: LUXURY_EASE }}
                  className="absolute inset-0 bg-[#242321]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={activeFilter}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: LUXURY_EASE }}
        className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
      >
        {visiblePhotos.map((photo, index) => (
          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.05, ease: LUXURY_EASE }}
            className={`group bg-white border border-[#242321]/10 flex flex-col overflow-hidden ${
              photo.aspect === 'wide' && activeFilter === 'All Spaces'
                ? 'md:col-span-2 lg:col-span-2'
                : ''
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setSlideDirection(1);
                setLightboxIndex(index);
              }}
              aria-label={`Open ${photo.title} in full-screen lightbox`}
              className="relative block w-full text-left aspect-[16/10] overflow-hidden cursor-zoom-in"
            >
              <ShowroomImage
                src={photo.src}
                alt={photo.alt}
                fallbackTitle={photo.title}
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[#242321]/85 text-[#F7F4EE] px-3 py-1.5 text-xs font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View</span>
              </span>
            </button>
            <figcaption className="p-5 flex flex-col gap-1">
              <span className="text-xs text-[#967653]">{photo.category}</span>
              <span className="font-serif text-xl font-medium text-[#242321]">{photo.title}</span>
              <span className="text-xs leading-relaxed text-[#242321]/65">{photo.caption}</span>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>

      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activePhoto.title} image preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 bg-[#242321]/95 flex flex-col items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.3, ease: LUXURY_EASE }}
              className="relative w-full max-w-5xl bg-[#242321] border border-[#F7F4EE]/15 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#F7F4EE]/10 text-[#F7F4EE]">
                <div>
                  <p className="text-xs text-[#A8957C]">{activePhoto.category}</p>
                  <p className="font-serif text-xl">{activePhoto.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close lightbox"
                  className="inline-flex items-center justify-center w-10 h-10 text-[#F7F4EE] hover:bg-[#F7F4EE]/10 transition-colors"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-black flex items-center justify-center h-[60vh] sm:h-[68vh] overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, x: slideDirection * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: slideDirection * -24 }}
                    transition={{ duration: 0.28, ease: LUXURY_EASE }}
                    className="max-h-full w-auto max-w-full object-contain"
                  />
                </AnimatePresence>

                {visiblePhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepPhoto(-1)}
                      aria-label="Previous photograph"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#242321]/80 hover:bg-[#242321] text-white inline-flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepPhoto(1)}
                      aria-label="Next photograph"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#242321]/80 hover:bg-[#242321] text-white inline-flex items-center justify-center transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#F7F4EE]/75">
                <p>{activePhoto.caption}</p>
                <p className="tabular-nums shrink-0 text-[#A8957C]">
                  {lightboxIndex + 1} / {visiblePhotos.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
