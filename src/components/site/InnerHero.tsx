import Link from 'next/link';
import { HeartIcon } from '@phosphor-icons/react/ssr';
import { Eyebrow, BrushWord } from '@/components/site/ui';
import { Reveal } from '@/components/Reveal';
import { HeroBackground } from '@/components/site/HeroBackground';
import { BackStrip } from '@/components/site/BackLink';
import { localeHref, type Locale } from '@/lib/i18n';

// Hero des pages secondaires — README : « min(64vh,580px) / mobile
// min(82svh,640px) », même dégradé horizontal/vertical que l'accueil.
export function InnerHero({
  locale,
  eyebrow,
  titlePre = '',
  titleWord,
  titlePost = '',
  intro,
  image,
  imageAlt,
  objectPosition = '50% 35%',
  imageMobile,
  photoPool,
  still = false,
  cta,
  backHref
}: {
  locale: Locale;
  eyebrow: string;
  titlePre?: string;
  titleWord?: string;
  titlePost?: string;
  intro?: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  /** Première photo différente sur téléphone et tablette. */
  imageMobile?: string;
  photoPool?: { src: string; position: string; desktop?: boolean; mobile?: boolean }[];
  /** Photo fixe, sans défilement (articles d'actualité). */
  still?: boolean;
  cta?: { donate: string; sponsor: string };
  /** Page hors menu : bouton « Retour » ; lien de repli si le visiteur arrive directement. */
  backHref?: string;
}) {
  const href = (p: string) => localeHref(p, locale);
  return (
    <>
    <section className="relative flex min-h-[min(82svh,640px)] items-end overflow-hidden bg-night text-cream dk:min-h-[min(64vh,580px)] dk:items-center">
      <HeroBackground src={image} alt={imageAlt} position={objectPosition} mobileSrc={imageMobile} pool={photoPool} still={still} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--scrim-1)_0%,var(--scrim-2)_30%,var(--scrim-5)_58%,var(--scrim-5)_100%)] dk:bg-[linear-gradient(90deg,var(--scrim-5)_0%,var(--scrim-4)_34%,var(--scrim-1)_64%,var(--scrim-0)_100%)]" />
      {/* Bas à 72 px sur téléphone : le bouton pause des photos (44 px, posé
          à 16 px du bas) cachait la fin de l'introduction (27/11/2026). */}
      <div className="relative mx-auto w-full max-w-[1280px] px-5 pt-10 pb-[72px] dk:px-12 dk:pb-[88px] dk:pt-[128px]">
        <Reveal eager className="flex max-w-[620px] flex-col gap-4 mx-auto items-center text-center dk:mx-0 dk:items-start dk:text-left dk:gap-6">
          <Eyebrow dark>{eyebrow}</Eyebrow>
          <h1 className="m-0 text-balance font-serif text-[32px] font-medium leading-[1.08] tracking-[-0.01em] dk:text-[clamp(38px,5vw,64px)]">
            {titlePre}
            {titleWord && <BrushWord>{titleWord}</BrushWord>}
            {titlePost}
          </h1>
          {intro && (
            <p className="m-0 max-w-[460px] text-pretty text-[15px] leading-[1.5] text-on-dark-1 dk:mt-0 dk:max-w-[540px] dk:text-[20px] dk:leading-[1.6]">{intro}</p>
          )}
          {cta && (
            <div className="flex flex-wrap justify-center gap-3 dk:justify-start">
              <Link
                href={href('/dons')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-br from-gold-hover to-gold px-7 text-[13px] font-bold uppercase tracking-wide text-night no-underline transition-opacity hover:text-night hover:opacity-90"
              >
                <HeartIcon size="1em" aria-hidden />
                {cta.donate}
              </Link>
              <Link
                href={href('/parrainer')}
                className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-full border border-cream/35 px-[26px] text-[13px] font-semibold uppercase tracking-wide text-cream no-underline transition-colors hover:border-gold hover:text-gold-hover"
              >
                {cta.sponsor}
              </Link>
            </div>
          )}
        </Reveal>
      </div>
    </section>
    {backHref && <BackStrip href={backHref} locale={locale} />}
    </>
  );
}
