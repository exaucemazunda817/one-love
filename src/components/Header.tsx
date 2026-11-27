'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { HeartIcon, ListIcon, XIcon, CaretRightIcon, FacebookLogoIcon } from '@phosphor-icons/react';
import { chrome, localeHref, alternateHref, FACEBOOK_URL, type Locale } from '@/lib/i18n';
import { cx } from '@/components/site/ui';

const LOGO = '/brand/logo-one-love-rond.png';

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  // Fermeture animée : le menu reste affiché le temps du fondu de sortie.
  const [closing, setClosing] = useState(false);
  const closeTimer = useRef(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Lien actuellement en « verre » dans le menu mobile (survolé au doigt/à la
  // souris) : même principe que Gospel Nation, sans le glissement animé d'un
  // repère commun aux deux sites — ici un simple état posé par lien.
  const [glassHref, setGlassHref] = useState<string | null>(null);
  const t = chrome[locale];
  const other = alternateHref(pathname);
  const otherLabel = locale === 'fr' ? 'EN' : 'FR';

  // Referme le menu quand on change de page.
  useEffect(() => {
    setOpen(false);
    setClosing(false);
  }, [pathname]);

  // Fermeture avec un court fondu (07/10/2026), immédiate si le visiteur a
  // demandé moins d'animations.
  function closeMenu() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOpen(false);
      return;
    }
    setClosing(true);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 240);
  }
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Menu mobile modal : focus dans le menu à l'ouverture, Échap pour fermer,
  // Tab qui reste dans le menu, focus rendu au bouton à la fermeture
  // (WCAG 2.1.1 et 2.4.3 ; audit du 29/09/2026).
  useEffect(() => {
    if (!open) return;
    const items = () =>
      menuRef.current
        ? [...menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
        : [];
    items()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== 'Tab') return;
      const list = items();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      triggerRef.current?.focus();
    };
  }, [open]);

  // Bloque le défilement de la page derrière le menu plein écran.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Toujours vers la page Faire un don dédiée — jamais une ancre sur
  // l'accueil, qui n'a plus de module de don en page.
  const donate = localeHref('/dons', locale);
  const isActive = (href: string) => {
    const full = localeHref(href, locale);
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <>
      {/* Desktop (≥ 1200 px) */}
      <header className="fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-40 hidden px-8 dk:block">
        <div className="mx-auto flex max-w-[1280px] items-center gap-4 rounded-full border border-gold/25 bg-night/85 py-2 pl-3 pr-3 shadow-ol-float backdrop-blur-md">
          <Link href={localeHref('/', locale)} aria-label={t.home} translate="no" className="flex flex-none">
            <Image src={LOGO} alt="One Love" translate="no" width={48} height={48} priority className="h-12 w-12" />
          </Link>
          <nav className="flex min-w-0 flex-1 justify-center" aria-label={locale === 'fr' ? 'Navigation principale' : 'Main navigation'}>
            {t.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={localeHref(item.href, locale)}
                  aria-current={active ? 'page' : undefined}
                  className={cx(
                    'inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[14px] no-underline hover:text-gold-hover',
                    active ? 'font-extrabold text-gold-hover' : 'font-semibold text-on-dark-1'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-none items-center gap-2.5">
            <div className="flex text-[13px] font-extrabold">
              {locale === 'fr' ? (
                <>
                  <span className="rounded-md bg-cream px-2 py-[5px] text-night">FR</span>
                  <Link href={other.href} hrefLang="en" lang="en" aria-label="English" className="px-2 py-[5px] text-on-dark-2 no-underline hover:text-gold-hover">
                    EN
                  </Link>
                </>
              ) : (
                <>
                  <Link href={other.href} hrefLang="fr" lang="fr" aria-label="Français" className="px-2 py-[5px] text-on-dark-2 no-underline hover:text-gold-hover">
                    FR
                  </Link>
                  <span className="rounded-md bg-cream px-2 py-[5px] text-night">EN</span>
                </>
              )}
            </div>
            <Link
              href={donate}
              className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-full bg-gold px-[22px] text-[16px] font-extrabold text-night no-underline hover:bg-gold-hover hover:text-night"
            >
              <HeartIcon size="1em" aria-hidden />
              {t.donate}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile (< 1200 px) */}
      <header className="fixed inset-x-0 top-[max(1rem,env(safe-area-inset-top))] z-40 px-4 dk:hidden">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between rounded-full border border-gold/25 bg-night/85 py-1.5 pl-2.5 pr-1.5 shadow-ol-float backdrop-blur-md">
        <Link href={localeHref('/', locale)} aria-label={t.home} translate="no" className="flex">
          <Image src={LOGO} alt="One Love" translate="no" width={44} height={44} priority className="h-11 w-11" />
        </Link>
        <div className="flex items-center gap-1">
          <Link
            href={other.href}
            hrefLang={locale === 'fr' ? 'en' : 'fr'}
            lang={locale === 'fr' ? 'en' : 'fr'}
            aria-label={locale === 'fr' ? 'English' : 'Français'}
            className="inline-flex min-h-11 items-center px-2.5 text-[14px] font-extrabold text-cream no-underline hover:text-gold-hover"
          >
            {otherLabel}
          </Link>
          <button
            type="button"
            ref={triggerRef}
            onClick={() => setOpen(true)}
            aria-label={t.openMenu}
            aria-expanded={open}
            aria-controls="menu-mobile"
            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-dark-surface"
          >
            <ListIcon size={24} className="text-cream" aria-hidden />
          </button>
        </div>
        </div>
      </header>

      {open && (
        <div
          id="menu-mobile"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'fr' ? 'Menu' : 'Menu'}
          data-state={closing ? 'closing' : 'open'}
          className="ol-menu fixed inset-0 z-50 flex flex-col overflow-auto bg-night/85 text-cream backdrop-blur-xl dk:hidden"
        >
          <div className="flex items-center justify-between px-4 py-2">
            <Image src={LOGO} alt="One Love" translate="no" width={44} height={44} className="h-11 w-11" />
            <button
              type="button"
              onClick={closeMenu}
              aria-label={t.closeMenu}
              className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-0 bg-dark-surface"
            >
              <XIcon size={24} className="text-cream" aria-hidden />
            </button>
          </div>
          <nav
            className="flex flex-1 flex-col gap-1 px-5 py-2"
            onScroll={() => setGlassHref(null)}
          >
            {t.nav.map((item, index) => {
              const active = isActive(item.href);
              const glass = glassHref === item.href;
              return (
                <Link
                  key={item.href}
                  href={localeHref(item.href, locale)}
                  aria-current={active ? 'page' : undefined}
                  onMouseEnter={() => setGlassHref(item.href)}
                  onMouseLeave={() => setGlassHref(null)}
                  onFocus={() => setGlassHref(item.href)}
                  onBlur={() => setGlassHref(null)}
                  onTouchStart={() => setGlassHref(item.href)}
                  onTouchEnd={() => setGlassHref(null)}
                  onTouchCancel={() => setGlassHref(null)}
                  style={{ '--i': index } as React.CSSProperties}
                  className={cx(
                    'ol-menu-item flex min-h-14 items-center justify-between rounded-2xl border px-4 font-serif text-[22px] no-underline transition-colors duration-200',
                    glass
                      ? 'border-white/30 bg-white/15 text-gold-hover shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_-6px_rgba(0,0,0,0.5)] backdrop-blur-md'
                      : active
                        ? 'border-white/15 bg-white/[0.06] text-gold-hover'
                        : 'border-transparent text-cream'
                  )}
                >
                  {item.label}
                  <CaretRightIcon
                    size={18}
                    className={cx('transition-colors duration-200', glass || active ? 'text-gold-hover' : 'text-taupe')}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </nav>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ '--i': t.nav.length } as React.CSSProperties}
            className="ol-menu-item mx-5 mt-2 flex min-h-12 items-center gap-2.5 text-[15px] text-on-dark-1 no-underline hover:text-gold-hover"
          >
            <FacebookLogoIcon size={22} aria-hidden />
            Facebook
          </a>
          <div className="ol-menu-item flex flex-col gap-3 px-5 pb-7 pt-4" style={{ '--i': t.nav.length + 1 } as React.CSSProperties}>
            <div className="flex gap-2 text-[14px] font-extrabold">
              {locale === 'fr' ? (
                <>
                  <span className="rounded-full bg-cream px-4 py-2.5 text-night">Français</span>
                  <Link href={other.href} hrefLang="en" className="rounded-full border-[1.5px] border-dark-border px-4 py-2.5 text-cream no-underline">
                    English
                  </Link>
                </>
              ) : (
                <>
                  <Link href={other.href} hrefLang="fr" className="rounded-full border-[1.5px] border-dark-border px-4 py-2.5 text-cream no-underline">
                    Français
                  </Link>
                  <span className="rounded-full bg-cream px-4 py-2.5 text-night">English</span>
                </>
              )}
            </div>
            <Link
              href={donate}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold text-[17px] font-extrabold text-night no-underline hover:bg-gold-hover hover:text-night"
            >
              <HeartIcon size="1em" aria-hidden />
              {t.donate}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
