import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config';

const NAV_LINKS = [
  { label: 'الفكرة', href: '#idea' },
  { label: 'البرنامج', href: '#program' },
  { label: 'آلية العمل', href: '#journey' },
  { label: 'حاسبة الأرباح', href: '#earnings' },
  { label: 'عن DXN', href: '#about-dxn' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showJoinCta, setShowJoinCta] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Show top "انضم الآن" button only after the user finishes exploring the scrollytelling stage
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - window.innerHeight * 0.9, 1400) : 1800;
      setShowJoinCta(y >= threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D8CEF2]/12 bg-[#120826]/86 shadow-[0_12px_40px_rgba(6,2,18,0.65)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity — clean single-line layout on all screens */}
        <a href="#hero" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/50 bg-[#180B33] shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-full w-full scale-110 object-cover"
            />
          </div>
          <div className="flex min-w-0 flex-col leading-snug">
            <span className="font-hero truncate text-sm font-bold text-gold-gradient sm:text-base">
              {BRAND_CONFIG.ownerNameAr}
            </span>
            <span className="truncate whitespace-nowrap text-[11px] font-medium text-[#D8CEF2]/80 sm:text-xs">
              مبادرة ريادة الأعمال • DXN SMIP
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#D8CEF2]/85 transition-colors hover:text-[#F5E09B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: "انضم الآن" appears smoothly only after the scrollytelling experience */}
        <div className="flex shrink-0 items-center gap-2.5">
          {showJoinCta && (
            <a
              href="#apply"
              className="btn-gold inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold whitespace-nowrap sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>انضم الآن</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="القائمة"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D8CEF2]/20 bg-white/5 text-[#F4F0FC] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#D8CEF2]/12 bg-[#14092B]/96 px-5 py-4 backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-2.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#EFE9FA] transition-colors hover:bg-white/5 hover:text-[#F5E09B]"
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
              <span>قدّم طلب الانضمام الآن</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
