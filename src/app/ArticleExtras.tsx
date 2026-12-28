import Image from 'next/image';
import {
  amazonHrefFromUrl,
  amazonLinkLabelFromUrl,
  amazonRel,
} from '../lib/affiliate';

type ArticleImage = {
  src: string;
  alt: string;
  caption?: string;
};

type AffiliateProduct = {
  name: string;
  url: string;
  compatibilityNote: string;
};

type ArticleExtrasProps = {
  image?: ArticleImage;
  affiliateProducts: AffiliateProduct[];
};

export default function ArticleExtras({
  image,
  affiliateProducts,
}: ArticleExtrasProps) {
  const hasImage = Boolean(image?.src && image.alt);
  const hasProducts = affiliateProducts.length > 0;

  if (!hasImage && !hasProducts) {
    return null;
  }

  return (
    <section aria-labelledby="article-extras-heading">
      <h2 id="article-extras-heading">Przydatne materiały</h2>

      {hasImage && image && (
        <figure>
          <Image
            src={image.src}
            alt={image.alt}
            width={1168}
            height={784}
            sizes="(max-width: 768px) 100vw, 768px"
            loading="lazy"
            className="h-auto w-full"
          />
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      )}

      {hasProducts && (
        <>
          <p>
            Poniższe odnośniki prowadzą do Amazon; tag afiliacyjny jest
            dokładany tylko dla rynku, dla którego został ustawiony. Jeśli
            link ma tag i dokonasz zakupu, możemy otrzymać prowizję.
          </p>
          <ul>
            {affiliateProducts.map((product) => (
              <li key={product.url}>
                <a href={amazonHrefFromUrl(product.url)} target="_blank" rel={amazonRel(amazonHrefFromUrl(product.url))}>
                  {product.name}{' '}
                  <span className="text-xs opacity-70">{amazonLinkLabelFromUrl(product.url)}</span>
                </a>
                <span> — {product.compatibilityNote}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
