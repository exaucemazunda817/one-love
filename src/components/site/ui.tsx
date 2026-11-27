import Link from 'next/link';
import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { BackStrip } from '@/components/site/BackLink';
import Image from 'next/image';

// Primitives visuelles du design system 2026. Les valeurs (tailles,
// espacements, couleurs) sont celles de la maquette, au pixel près.

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

const BRUSH_PATH =
  'M3 13 C45 5 120 3 197 7 C199 8 198 10 196 10 C130 9 60 12 6 17 C2 17 1 14 3 13 Z';

/** Dégradé « cœur » du pinceau — à inclure une fois par page (dans le layout). */
export function BrushDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="ol-brush" x1="0" x2="1">
          <stop offset="0" style={{ stopColor: 'var(--copper-500)' }} />
          <stop offset="1" style={{ stopColor: 'var(--gold)' }} />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Trait de pinceau autonome (sous un chiffre, puce, séparateur de frise). */
export function Brush({
  className,
  style,
  fill = 'url(#ol-brush)',
  stretch = false
}: {
  className?: string;
  style?: React.CSSProperties;
  fill?: string;
  stretch?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 20"
      aria-hidden="true"
      preserveAspectRatio={stretch ? 'none' : undefined}
      className={className}
      style={style}
    >
      <path d={BRUSH_PATH} style={{ fill }} />
    </svg>
  );
}

/** Mot-clé souligné au pinceau dans un titre.
 *
 * Span EN LIGNE (pas `inline-block`) : les traducteurs des navigateurs
 * (Chrome, Google Traduction) traitent un `inline-block` comme un morceau à
 * part. Ils collaient alors les mots (« Notrehistoire », « Donnez
 * votretemps ») et traduisaient le mot seul, hors de sa phrase (« temps, »
 * devenait « températures »). Testé le 27/11/2026 : en ligne, la phrase est
 * traduite d'un bloc et reste juste. `whitespace-nowrap` garde le mot (ou
 * « RÊVES 2 ») sur une seule ligne, sous son trait. Un span en ligne est plus
 * haut qu’un inline-block (zone des lettres, pas hauteur de ligne) : le trait
 * passe de -0,12 em à -0,05 em pour rester à la même place. */
export function BrushWord({ children }: { children: ReactNode }) {
  return (
    <span className="relative whitespace-nowrap">
      {children}
      <svg
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute bottom-[-0.05em] left-[-3%] h-[0.22em] w-[106%]"
      >
        <path d={BRUSH_PATH} fill="url(#ol-brush)" />
      </svg>
    </span>
  );
}

/** Titre dont le dernier mot est souligné au pinceau (comme l'accueil). */
export function BrushLast({ text }: { text: string }) {
  const t = text.trim();
  const i = t.lastIndexOf(' ');
  if (i < 0) return <BrushWord>{t}</BrushWord>;
  return (
    <>
      {t.slice(0, i + 1)}
      <BrushWord>{t.slice(i + 1)}</BrushWord>
    </>
  );
}

/** Surtitre : Nunito 800, 13 px, capitales espacées. */
export function Eyebrow({
  children,
  dark = false,
  className
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cx(
        'text-[13px] font-extrabold uppercase tracking-[0.12em]',
        dark ? 'text-gold' : 'text-copper-700',
        className
      )}
    >
      {children}
    </span>
  );
}

/** En-tête sobre des pages utilitaires et légales (sans photo). */
export function TextHero({
  eyebrow,
  title,
  intro,
  back,
  image,
  imagePosition = '50% 50%'
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  /** Page hors menu : bouton « Retour » sous le bandeau (lien de repli si arrivée directe). */
  back?: { href: string; locale: 'fr' | 'en' };
  /** Photo de fond du bandeau (pages légales, 07/10/2026), sous un voile sombre. */
  image?: string;
  imagePosition?: string;
}) {
  return (
    <>
      <section className={`relative overflow-hidden bg-night text-cream ${image ? 'flex min-h-[380px] items-end dk:block dk:min-h-0' : ''}`}>
        {image && (
          <>
            <Image src={image} alt="" fill priority sizes="100vw" className="photo-tone object-cover" style={{ objectPosition: imagePosition }} />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,var(--scrim-2)_0%,var(--scrim-4)_60%,var(--scrim-5)_100%)] dk:bg-[linear-gradient(90deg,var(--scrim-5)_0%,var(--scrim-4)_45%,var(--scrim-2)_100%)]" />
          </>
        )}
        <Reveal eager className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-4 text-center dk:items-start dk:text-left px-[clamp(20px,4vw,32px)] pb-[clamp(40px,6vw,72px)] pt-[clamp(120px,12vw,148px)]">
          {eyebrow && <Eyebrow dark>{eyebrow}</Eyebrow>}
          <h1 className="m-0 max-w-[820px] text-balance font-serif text-[clamp(34px,5vw,56px)] font-medium leading-[1.1] tracking-[-0.01em]">
            {title}
          </h1>
          {intro && <p className="m-0 max-w-[620px] text-pretty text-[15px] leading-[1.5] text-on-dark-1 dk:mt-0 dk:text-[17px] dk:leading-[1.6]">{intro}</p>}
        </Reveal>
      </section>
      {back && <BackStrip href={back.href} locale={back.locale} />}
    </>
  );
}

export const h2Class =
  'm-0 font-serif text-[clamp(30px,3.6vw,46px)] font-medium leading-[1.15] text-balance';

// Boutons (pilule, nowrap). Les tailles varient d'un bloc à l'autre dans la
// maquette : seule la « peau » est factorisée ici, la hauteur reste au site
// d'appel.
/** Rectangle décoratif (chevrons répétés) tenant lieu de photo tant que
 * l'association n'a pas fourni le vrai visuel — jamais une photo inventée. */
/** Bandeau d'appel noir de fin de page (Qui sommes-nous, Notre action). */
export function CallBanner({
  title,
  text,
  donateLabel,
  sponsorLabel,
  donateHref,
  sponsorHref,
  Icon,
  spaced = true,
  image,
  imagePosition = '50% 30%'
}: {
  title: ReactNode;
  text: ReactNode;
  donateLabel: string;
  /** Bouton secondaire facultatif (absent sur la page du village). */
  sponsorLabel?: string;
  donateHref: string;
  sponsorHref?: string;
  Icon: React.ComponentType<{ size?: number | string; 'aria-hidden'?: boolean }>;
  /** Espace au-dessus du bandeau (faux si la section précédente a déjà sa marge basse). */
  spaced?: boolean;
  /** Photo derrière le bandeau (07/10/2026, validé par Mazunda) : en haut sur
   * téléphone, à droite sur ordinateur, fondue dans le noir (.ol-cb-photo). */
  image?: string;
  imagePosition?: string;
}) {
  return (
    <section className={`mx-auto max-w-[1200px] px-[clamp(12px,3vw,32px)] pb-[clamp(56px,8vw,104px)] ${spaced ? 'pt-[clamp(40px,6vw,72px)]' : ''}`}>
      <Reveal className={`relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] items-center gap-7 overflow-hidden rounded-card bg-night p-[clamp(28px,5vw,56px)] text-cream ${image ? 'max-md:pt-[230px] dk:min-h-[320px]' : ''}`}>
        {image && (
          <Image src={image} alt="" fill sizes="(max-width: 767px) 100vw, 640px" className="ol-cb-photo photo-tone object-cover" style={{ objectPosition: imagePosition }} />
        )}
        <div className="relative flex flex-col gap-3">
          <h2 className="m-0 text-balance font-serif text-[clamp(28px,3.2vw,40px)] font-medium leading-[1.2]">{title}</h2>
          <p className="m-0 text-[17px] leading-[1.6] text-on-dark-1">{text}</p>
        </div>
        <div className="relative flex flex-wrap gap-3">
          {/* Lien interne (navigation sans rechargement) : un <a> classique
              rechargeait la page et rejouait l'intro du logo (signalé par
              Mazunda le 07/10/2026 sur la page du village). */}
          <Link
            href={donateHref}
            className="inline-flex min-h-[52px] max-w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-2 text-center text-[17px] font-extrabold text-night no-underline hover:bg-gold-hover hover:text-night sm:whitespace-nowrap"
          >
            <Icon size="1em" aria-hidden />
            {donateLabel}
          </Link>
          {sponsorLabel && sponsorHref && (
            <Link
              href={sponsorHref}
              className="inline-flex min-h-[52px] items-center whitespace-nowrap rounded-full border-2 border-gold px-[26px] text-[17px] font-bold text-gold-hover no-underline hover:bg-[rgba(232,154,44,.14)] hover:text-gold-hover"
            >
              {sponsorLabel}
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  );
}

export const btn = {
  primary:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-copper-600 font-bold text-white no-underline hover:bg-copper-700 hover:text-white',
  outlineLight:
    'inline-flex items-center justify-center whitespace-nowrap rounded-full border-2 border-cream font-bold text-cream no-underline hover:bg-[rgba(251,247,241,.12)] hover:text-cream',
  outlineCopper:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-copper-600 font-bold text-copper-600 no-underline hover:bg-copper-tint hover:text-copper-700',
  gold: 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gold font-extrabold text-night no-underline hover:bg-gold-hover hover:text-night',
  outlineGold:
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-gold font-bold text-gold-hover no-underline hover:bg-[rgba(232,154,44,.12)] hover:text-gold-hover'
};
