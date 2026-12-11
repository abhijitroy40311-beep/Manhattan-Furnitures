import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { CategoryInfo } from '../data/catalog';
import { getCollectionWhatsAppMessage } from '../utils/showroomLogic';
import { ShowroomImage } from './ShowroomImage';
import { WhatsAppButton } from './WhatsAppButton';

interface CollectionCardProps {
  collection: CategoryInfo;
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const title = collection.homeTitle || collection.name;

  return (
    <article className="group bg-white border border-[#242321]/10 flex flex-col transition-transform duration-200 hover:-translate-y-0.5">
      <Link
        to={`/collections?category=${collection.slug}`}
        className="block aspect-[4/3] overflow-hidden"
        aria-label={`Explore ${title}`}
      >
        <ShowroomImage
          src={collection.image}
          alt={collection.imageAlt}
          fallbackTitle={title}
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </Link>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-serif text-2xl font-medium text-[#242321]">{title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#242321]/70 flex-1">
          {collection.description}
        </p>

        <div className="mt-6 pt-5 border-t border-[#242321]/10 flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/collections?category=${collection.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#242321] hover:text-[#967653] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <WhatsAppButton
            label="Enquire"
            variant="subtle"
            size="sm"
            message={getCollectionWhatsAppMessage(title)}
            eventParams={{ collection: collection.slug }}
            ariaLabel={`Enquire about ${title} on WhatsApp`}
          />
        </div>
      </div>
    </article>
  );
}
