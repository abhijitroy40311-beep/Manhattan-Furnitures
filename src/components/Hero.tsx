import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SHOWROOM_IMAGES } from '../data/catalog';
import { LUXURY_EASE } from './MotionPrimitives';
import { ShowroomImage } from './ShowroomImage';

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section ref={heroRef} className="relative bg-[#242321] text-[#F7F4EE] overflow-hidden">
      <div className="relative min-h-[78vh] lg:min-h-[82vh] flex items-end">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: bgY, scale: bgScale }}
            className="w-full h-full will-change-transform"
          >
            <ShowroomImage
              src={SHOWROOM_IMAGES.heroLiving}
              alt="Spacious contemporary living room at Manhattan Furnitures featuring a bespoke warm ivory sectional sofa and solid walnut table"
              priority
              wrapperClassName="w-full h-full"
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#242321]/92 via-[#242321]/50 to-[#242321]/25"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#242321]/65 via-[#242321]/25 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pb-24">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: LUXURY_EASE }}
              className="text-xs sm:text-sm tracking-[0.14em] text-[#EAE3D8]/90 mb-4"
            >
              {BUSINESS_INFO.address.shortArea}
              <span className="mx-2.5 text-[#A8957C]" aria-hidden="true">
                ·
              </span>
              {BUSINESS_INFO.hours.summary}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.14, ease: LUXURY_EASE }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight text-[#FFFFFF]"
            >
              Furniture That Makes Your House Feel Like Home.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-5 text-base sm:text-lg leading-relaxed text-[#F7F4EE]/90 max-w-xl"
            >
              Discover thoughtfully designed sofas, recliners, dining furniture, beds and home
              furnishings at Manhattan Furnitures, Ahmedabad.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.64, delay: 0.34, ease: LUXURY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/collections"
                className="inline-flex items-center justify-center gap-2.5 bg-[#F7F4EE] text-[#242321] hover:bg-[#EAE3D8] px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 border border-[#F7F4EE]/60 text-[#F7F4EE] hover:bg-[#F7F4EE]/15 px-7 py-3.5 text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Visit Our Showroom</span>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
