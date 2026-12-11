import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { getProductWhatsAppMessage } from '../utils/showroomLogic';
import { ShowroomImage } from './ShowroomImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-white border border-[#242321]/10 flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <Link
        to={`/collections/${product.slug}`}
        className="block aspect-[4/3] overflow-hidden"
        aria-label={`View details for ${product.name}`}
      >
        <ShowroomImage
          src={product.image}
          alt={product.gallery[0]?.alt || product.name}
          fallbackTitle={product.name}
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-[#967653]">
          <span>{product.categoryLabel}</span>
          {product.customizable && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-[#242321]/65">Customizable</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-serif text-2xl font-medium text-[#242321] leading-snug">
          <Link
            to={`/collections/${product.slug}`}
            className="hover:text-[#967653] transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#242321]/70 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-[#242321]/10 flex items-center justify-between gap-2 text-sm">
          <span className="font-medium text-[#242321]">Request Price</span>
          <Link
            to={`/collections/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#242321]/75 hover:text-[#967653] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-4">
          <WhatsAppButton
            label="Enquire on WhatsApp"
            variant="primary"
            size="sm"
            message={getProductWhatsAppMessage(product.name)}
            eventName="product_enquiry"
            eventParams={{ product_id: product.id, product_name: product.name, category: product.category }}
            ariaLabel={`Enquire on WhatsApp about ${product.name}`}
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
