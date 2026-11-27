import Image from 'next/image';
import Link from 'next/link';
import {
  EnvelopeSimpleIcon,
  FacebookLogoIcon,
  InstagramLogoIcon,
  YoutubeLogoIcon
} from '@phosphor-icons/react/ssr';
import { NewsletterForm } from '@/components/forms/NewsletterForm';
import { Reveal } from '@/components/Reveal';
import {
  chrome,
  localeHref,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
  type Locale
} from '@/lib/i18n';

// Pas de 24 px entre deux liens (1,6 × la taille du texte), sur le modèle du
// pied de page de Gospel Nation : les cibles de 44 px de haut, posées lors de
// l'audit design, espaçaient trop les lignes (48 px de pas). 24 px reste la
// taille minimale de cible tactile recommandée (WCAG 2.5.8).
const linkClass =
  'flex min-h-8 items-center text-[15px] leading-[1.6] text-on-dark-1 no-underline hover:text-gold-hover sm:min-h-6';

export function Footer({ locale }: { locale: Locale }) {
  const t = chrome[locale].footer;
  return (
    <footer className="bg-night text-on-dark-1">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-[clamp(20px,4vw,32px)] pb-6 pt-[clamp(40px,5vw,56px)]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-8">
          <Reveal variant="soft" className="flex flex-col gap-3.5">
            <Image src="/brand/logo-one-love-rond.png" alt="One Love" translate="no" width={88} height={88} className="h-[88px] w-[88px]" />
            <p className="m-0 font-serif text-[18px] italic leading-[1.4] text-cream">{t.motto}</p>
          </Reveal>

          <Reveal variant="soft" delay={120} className="flex flex-col">
            <span className="mb-2 text-[13px] font-extrabold tracking-[0.08em] text-gold">{t.explore}</span>
            {t.links.map((l) => (
              <Link key={l.href} href={localeHref(l.href, locale)} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </Reveal>

          <Reveal variant="soft" delay={240} className="flex flex-col">
            <span className="mb-2 text-[13px] font-extrabold tracking-[0.08em] text-gold">{t.reach}</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} gap-2`}>
              <Reveal variant="pop" delay={300} className="flex"><EnvelopeSimpleIcon size={20} aria-hidden /></Reveal>
              {CONTACT_EMAIL}
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2`}>
              <Reveal variant="pop" delay={380} className="flex"><FacebookLogoIcon size={20} aria-hidden /></Reveal>
              Facebook
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2`}>
              <Reveal variant="pop" delay={440} className="flex"><InstagramLogoIcon size={20} aria-hidden /></Reveal>
              Instagram
            </a>
            <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2`}>
              <Reveal variant="pop" delay={500} className="flex"><YoutubeLogoIcon size={20} aria-hidden /></Reveal>
              YouTube
            </a>
          </Reveal>

          <Reveal variant="soft" delay={360} className="flex flex-col gap-2">
            <span className="text-[13px] font-extrabold tracking-[0.08em] text-gold">{t.newsletter}</span>
            <span className="text-[15px] leading-[1.5]">{t.newsletterText}</span>
            <NewsletterForm locale={locale} />
          </Reveal>
        </div>

        <Reveal variant="soft" delay={400} className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-dark-line pt-4 text-[13px] text-on-dark-3">
          <span>{t.legalLine}</span>
          <div className="flex flex-wrap gap-x-5">
            {t.legal.map((l) => (
              <Link
                key={l.href}
                href={'frOnly' in l ? l.href : localeHref(l.href, locale)}
                className="inline-flex min-h-8 items-center text-on-dark-3 underline hover:text-gold-hover sm:min-h-6"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
