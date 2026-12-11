import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, X, Info } from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  type CategorySlug,
} from '../data/catalog';
import { filterCatalogProducts } from '../utils/showroomLogic';
import { usePageSeo } from '../utils/seo';
import { LUXURY_EASE } from '../components/MotionPrimitives';
import { ProductCard } from '../components/ProductCard';
import { CTASection } from '../components/CTASection';

const VALID_SLUGS = new Set<string>(['all', ...CATEGORIES.map((c) => c.slug)]);

export function CollectionsPage() {
  usePageSeo({
    title: 'Furniture Collections | Manhattan Furnitures Ahmedabad',
    description:
      'Browse sofas, leather recliners, wooden sofa sets, dining tables, beds, bedroom furniture and home furnishings at Manhattan Furnitures in Ahmedabad.',
    path: '/collections',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';
  const initialCategory: CategorySlug = VALID_SLUGS.has(urlCategory)
    ? (urlCategory as CategorySlug)
    : 'all';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const nextCat = searchParams.get('category') || 'all';
    if (VALID_SLUGS.has(nextCat)) {
      setSelectedCategory(nextCat as CategorySlug);
    } else {
      setSelectedCategory('all');
    }
  }, [searchParams]);

  const handleSelectCategory = (slug: CategorySlug) => {
    setSelectedCategory(slug);
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filteredProducts = useMemo(
    () => filterCatalogProducts(CATALOG_PRODUCTS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery]
  );

  const activeCategoryMeta = CATEGORIES.find((c) => c.slug === selectedCategory);

  return (
    <>
      <section className="bg-[#EAE3D8]/65 border-b border-[#242321]/10 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.14em] text-[#967653]">
            Ahmedabad Furniture Catalogue
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#242321] leading-tight">
            {activeCategoryMeta ? activeCategoryMeta.name : 'Furniture Collections'}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#242321]/75 max-w-2xl">
            {activeCategoryMeta
              ? activeCategoryMeta.description
              : 'Explore sofas, leather recliners, wooden sofa sets, dining tables, beds, bedroom furniture, and home furnishings available to enquire at Manhattan Furnitures.'}
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-[#F7F4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Transparent Sample Inventory Notice */}
          <div className="mb-8 bg-white border border-[#242321]/10 px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-[#242321]/75">
            <Info className="w-4 h-4 text-[#967653] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[#242321]">Sample Catalogue Preview:</strong>{' '}
              Designs displayed below are demonstration concepts illustrating Manhattan Furnitures&apos;
              product categories until live showroom inventory is updated. Pricing and current
              floor availability are provided on request via WhatsApp or at our SG Highway showroom.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="space-y-4 pb-6 border-b border-[#242321]/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter furniture by category"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === 'all'}
                  onClick={() => handleSelectCategory('all')}
                  className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === 'all'
                      ? 'text-[#F7F4EE]'
                      : 'bg-[#EAE3D8]/75 text-[#242321]/80 hover:bg-[#EAE3D8] hover:text-[#242321]'
                  }`}
                >
                  {selectedCategory === 'all' && (
                    <motion.span
                      layoutId="collections-active-tab"
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="absolute inset-0 bg-[#242321]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">All Collections</span>
                </button>
                {CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category.slug;
                  return (
                    <button
                      key={category.slug}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleSelectCategory(category.slug)}
                      className={`relative px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isSelected
                          ? 'text-[#F7F4EE]'
                          : 'bg-[#EAE3D8]/75 text-[#242321]/80 hover:bg-[#EAE3D8] hover:text-[#242321]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="collections-active-tab"
                          transition={{ duration: 0.3, ease: LUXURY_EASE }}
                          className="absolute inset-0 bg-[#242321]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{category.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full md:w-64 shrink-0">
                <label htmlFor="catalogue-search" className="sr-only">
                  Search furniture designs
                </label>
                <Search
                  className="w-4 h-4 text-[#242321]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="catalogue-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search sofas, dining, beds..."
                  className="w-full bg-white border border-[#242321]/20 pl-10 pr-9 py-2 text-sm text-[#242321] placeholder:text-[#242321]/45 focus:border-[#967653]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center text-[#242321]/55 hover:text-[#242321]"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-[#242321]/65">
            <p className="tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'sample design' : 'sample designs'}
            </p>
            {(selectedCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  handleSelectCategory('all');
                  setSearchQuery('');
                }}
                className="text-[#967653] hover:text-[#242321] font-medium transition-colors"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${searchQuery.trim().toLowerCase()}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, ease: LUXURY_EASE }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.24), ease: LUXURY_EASE }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="mt-10 bg-white border border-[#242321]/10 p-12 text-center space-y-4">
              <h2 className="font-serif text-3xl text-[#242321]">
                No matching designs found
              </h2>
              <p className="text-sm text-[#242321]/70 max-w-md mx-auto">
                Try clearing your search term or selecting another furniture category, or ask our
                team directly about custom pieces not shown in this preview.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    handleSelectCategory('all');
                    setSearchQuery('');
                  }}
                  className="bg-[#242321] hover:bg-[#3A3835] text-[#F7F4EE] px-6 py-3 text-sm font-medium transition-colors"
                >
                  Show All Collections
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTASection
        headline="Need Help Choosing the Right Piece?"
        description="Send us a photo of your room or your preferred dimensions on WhatsApp to explore showroom and custom options."
      />
    </>
  );
}
