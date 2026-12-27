import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroEl = document.getElementById('hero');
      const threshold = heroEl ? Math.max(heroEl.offsetHeight - window.innerHeight * 0.9, 1400) : 1800;
      setVisible(window.scrollY >= threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const href = buildWhatsAppUrl(
    'السلام عليكم أستاذة خديجة، أرغب بالتعرف أكثر على برنامج دعم المؤثرين من DXN (SMIP) وكيفية الانضمام.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب مع المدربة خديجة إبراهيم"
      className="group fixed bottom-5 left-5 z-50 flex items-center gap-2.5 rounded-full border border-[#10B981]/50 bg-[#0F2A26]/90 px-4 py-3 text-white shadow-[0_12px_35px_rgba(16,185,129,0.4)] backdrop-blur-xl transition-all duration-300 hover:scale-105 hover:bg-[#10B981] hover:text-[#071B15]"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-[#10B981] group-hover:bg-[#071B15]" />
      </span>
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-sm font-bold sm:inline">تواصل عبر واتساب</span>
    </a>
  );
}
