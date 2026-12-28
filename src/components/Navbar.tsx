import { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { BRAND_CONFIG } from '../config';
import { useApp } from '../context/AppContext';
import type { LangCode } from '../i18n/translations';

const LANG_OPTIONS: { code: LangCode; label: string }[] = [
  { code: 'ar', label: 'ع' },
  { code: 'en', label: 'EN' },
  { code: 'tr', label: 'TR' },
];

export function Navbar() {
  const { lang, setLang, theme, toggleTheme, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: t.nav.idea, href: '#idea' },
    { label: t.nav.program, href: '#program' },
    { label: t.nav.journey, href: '#journey' },
    { label: t.nav.earnings, href: '#earnings' },
    { label: t.nav.aboutDxn, href: '#about-dxn' },
    { label: t.nav.faq, href: '#faq' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightScrolled = scrolled && theme === 'light';

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? isLightScrolled
            ? 'border-b border-[#7C60B2]/20 bg-[#F7F4FC]/90 shadow-[0_10px_34px_rgba(28,16,54,0.12)] backdrop-blur-xl'
            : 'border-b border-[#D8CEF2]/12 bg-[#120826]/86 shadow-[0_12px_40px_rgba(6,2,18,0.65)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-2.5 sm:gap-3 sm:px-6 sm:py-3 lg:px-8">
        {/* Brand Identity — full name & subtitle completely unobstructed */}
        <a href="#hero" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/55 bg-[#180B33] shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={t.ownerName}
              className="h-full w-full scale-110 object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-col leading-snug">
            <span
              className={`font-hero truncate text-xs font-bold sm:text-base ${
                isLightScrolled ? 'text-[#7C5309]' : 'text-gold-gradient'
              }`}
            >
              {t.ownerName}
            </span>
            <span
              className={`truncate whitespace-nowrap text-[10px] font-medium sm:text-xs ${
                isLightScrolled ? 'text-[#4A3C6E]' : 'text-[#D8CEF2]/80'
              }`}
            >
              {t.brandSubtitle}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-5 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                isLightScrolled
                  ? 'text-[#2E1E52] hover:text-[#9A6F14]'
                  : 'text-[#D8CEF2]/85 hover:text-[#F5E09B]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Language Switcher (AR/EN/TR) + Dark/Light Toggle + Mobile Menu */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Compact Language Switcher */}
          <div
            className={`inline-flex items-center rounded-full border p-0.5 text-[11px] font-bold ${
              isLightScrolled
                ? 'border-[#7C60B2]/25 bg-white/80'
                : 'border-[#D8CEF2]/20 bg-[#120826]/65'
            }`}
            role="group"
            aria-label="Language"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  className={`cursor-pointer rounded-full px-2 py-1 transition-all ${
                    active
                      ? 'bg-gradient-to-l from-[#F5E09B] to-[#D4AF37] text-[#120826] shadow-sm'
                      : isLightScrolled
                        ? 'text-[#3E2E62] hover:text-[#1C1036]'
                        : 'text-[#D8CEF2]/75 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            title={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition-all ${
              isLightScrolled
                ? 'border-[#7C60B2]/25 bg-white/85 text-[#8A5F0C] hover:border-[#D4AF37]'
                : 'border-[#D8CEF2]/20 bg-white/8 text-[#F5E09B] hover:border-[#D4AF37]/60'
            }`}
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={t.nav.menu}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border lg:hidden ${
              isLightScrolled
                ? 'border-[#7C60B2]/25 bg-white/85 text-[#1C1036]'
                : 'border-[#D8CEF2]/20 bg-white/8 text-[#F4F0FC]'
            }`}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          className={`border-t px-5 py-4 backdrop-blur-2xl lg:hidden ${
            theme === 'light'
              ? 'border-[#7C60B2]/15 bg-[#F7F4FC]/96'
              : 'border-[#D8CEF2]/12 bg-[#14092B]/96'
          }`}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  theme === 'light'
                    ? 'text-[#1C1036] hover:bg-[#7C60B2]/10'
                    : 'text-[#EFE9FA] hover:bg-white/5 hover:text-[#F5E09B]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#apply"
              onClick={() => setOpen(false)}
              className="btn-gold mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold"
            >
              <Sparkles className="h-4 w-4" />
              <span>{t.nav.applyCta}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
