import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Sparkles,
  ShieldCheck,
  Store,
  Truck,
  HeartHandshake,
  Video,
  Calendar,
  Clock,
  Globe,
  Mail,
  MessageCircle,
  Send,
  CheckCircle2,
  Sun,
  Moon,
  ArrowDown,
  Lock,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';
import { useApp } from '../context/AppContext';
import type { LangCode } from '../i18n/translations';
import { DxnOfficialLogo } from './DxnOfficialLogo';

const VIP_COPY = {
  ar: {
    pageTitle: 'دعوة خاصة للمؤثرين | المدربة خديجة إبراهيم — DXN SMIP',
    badge: 'رابط خاص • لمؤثري السوشال ميديا فقط',
    h1Start: 'شاهد الفكرة في 3 دقائق',
    h1Gold: 'واحجز لقاءك التعريفي الخاص',
    subtitle:
      'فرصة شراكة عالمية مصمّمة لتناسب حضورك ومصداقيتك أمام جمهورك — بدون تغيير محتواك أو أي التزام مالي.',
    watchBtn: 'الانتقال مباشرة لحجز الموعد',
    videoBadge: 'العرض التعريفي المختصر • 3 دقائق',
    videoPlaceholderTitle: 'الفيديو التعريفي جاهز للإضافة هنا',
    videoPlaceholderDesc:
      'أرسل رابط الفيديو (YouTube / Vimeo / Google Drive) أو ملف MP4 ليتم عرضه هنا مباشرة بدقة عالية.',
    highlightsTitle: 'خلاصة الفكرة في سطور',
    highlights: [
      {
        icon: 'shield',
        title: 'انضمام مجاني بالكامل (0$)',
        desc: 'لا يُشترط أي شراء شخصي أو رأس مال للبدء.',
      },
      {
        icon: 'store',
        title: 'متجر شخصي جاهز باسمك',
        desc: 'تختار حتى 12 منتجاً يناسب أسلوب حياتك ومحتواك.',
      },
      {
        icon: 'truck',
        title: 'صفر مخزون أو شحن',
        desc: 'DXN تتولى التجهيز والتوصيل والتسعير تلقائياً.',
      },
      {
        icon: 'heart',
        title: 'مرونة كاملة وإشراف مباشر',
        desc: 'المشروع اختياري بالكامل مع توجيه المدربة خديجة إبراهيم.',
      },
    ],
    bookingBadge: 'الخطوة التالية • لقاء خاص عبر Google Meet',
    bookingTitleStart: 'سجّل بياناتك ',
    bookingTitleGold: 'واختر التوقيت المناسب لك',
    bookingSub:
      'نراجع حسابك خلال 24 ساعة ونرسل لك رابط لقائنا التعريفي الخاص لشرح كامل التفاصيل بكل شفافية.',
    nameLabel: 'الاسم الكامل *',
    namePlaceholder: 'اكتب اسمك الكامل',
    countryLabel: 'الدولة *',
    accountLabel: 'رابط حسابك الرئيسي (Instagram / TikTok / YouTube) *',
    nicheLabel: 'مجال المحتوى',
    followersLabel: 'فئة المتابعين التقريبية',
    legalNote:
      'ملاحظة: تسجيل البيانات يعني طلب لقاء تعريفي لشرح التفاصيل فقط، دون أي التزام بالانضمام أو النشر. تخضع الأرباح والعمولات للخطة المعتمدة.',
    footerNote: 'بوابة الدعوات الخاصة — المدربة خديجة إبراهيم (DXN SMIP)',
    directWa: 'تواصل مباشر عبر واتساب',
  },
  en: {
    pageTitle: 'Private Creator Invitation | Coach Khadeja Ibrahim — DXN SMIP',
    badge: 'Private Link • For Social Media Influencers',
    h1Start: 'Watch the 3-Minute Overview',
    h1Gold: '& Book Your Private Session',
    subtitle:
      'A global partnership designed around your presence and audience trust — without changing your content or upfront investment.',
    watchBtn: 'Jump to Booking Form',
    videoBadge: 'Introductory Briefing • 3 Minutes',
    videoPlaceholderTitle: 'Your Briefing Video Will Appear Here',
    videoPlaceholderDesc:
      'Send your video link (YouTube / Vimeo / Google Drive) or MP4 file and we will embed it right here in crisp HD.',
    highlightsTitle: 'The Opportunity in Brief',
    highlights: [
      {
        icon: 'shield',
        title: '100% Free to Join ($0)',
        desc: 'No personal purchase or capital required to start.',
      },
      {
        icon: 'store',
        title: 'Personal Turnkey Store',
        desc: 'Feature up to 12 products matching your lifestyle.',
      },
      {
        icon: 'truck',
        title: 'Zero Inventory or Shipping',
        desc: 'DXN handles fulfillment, delivery, and pricing.',
      },
      {
        icon: 'heart',
        title: 'Full Flexibility & Mentorship',
        desc: 'Completely optional with Coach Khadeja Ibrahim.',
      },
    ],
    bookingBadge: 'Next Step • Private Google Meet Session',
    bookingTitleStart: 'Submit Your Details & ',
    bookingTitleGold: 'Choose Your Preferred Time',
    bookingSub:
      'We review your profile within 24 hours and send your private Google Meet link to walk through every detail transparently.',
    nameLabel: 'Full Name *',
    namePlaceholder: 'Enter your full name',
    countryLabel: 'Country *',
    accountLabel: 'Main Social Account URL (Instagram / TikTok / YouTube) *',
    nicheLabel: 'Content Niche',
    followersLabel: 'Approximate Followers',
    legalNote:
      'Note: Submitting this form requests an introductory briefing only, with zero obligation to join or post. Commissions follow the official plan.',
    footerNote: 'Private Creator Portal — Coach Khadeja Ibrahim (DXN SMIP)',
    directWa: 'Direct WhatsApp Chat',
  },
  tr: {
    pageTitle: 'Özel İçerik Üreticisi Daveti | Eğitmen Khadeja Ibrahim — DXN SMIP',
    badge: 'Özel Bağlantı • Sosyal Medya Fenomenleri İçin',
    h1Start: '3 Dakikalık Tanıtımı İzleyin',
    h1Gold: 've Özel Görüşmenizi Planlayın',
    subtitle:
      'İçeriğinizi değiştirmeden ve hiçbir ön yatırım yapmadan, güveninize ve duruşunuza yakışan küresel bir iş ortaklığı.',
    watchBtn: 'Randevu Formuna Geç',
    videoBadge: 'Kısa Tanıtım Videosu • 3 Dakika',
    videoPlaceholderTitle: 'Tanıtım Videonuz Burada Yayınlanacak',
    videoPlaceholderDesc:
      'Video bağlantınızı (YouTube / Vimeo / Google Drive) veya MP4 dosyanızı paylaştığınızda buraya hemen eklenecektir.',
    highlightsTitle: 'Kısaca Sistem Özeti',
    highlights: [
      {
        icon: 'shield',
        title: 'Tamamen Ücretsiz Katılım (0$)',
        desc: 'Başlamak için kişisel satın alma şartı yoktur.',
      },
      {
        icon: 'store',
        title: 'Size Özel Hazır Mağaza',
        desc: 'Yaşam tarzınıza uygun 12 ürüne kadar seçebilirsiniz.',
      },
      {
        icon: 'truck',
        title: 'Stok ve Kargo Derdi Yok',
        desc: 'DXN paketleme, teslimat ve fiyatlandırmayı yönetir.',
      },
      {
        icon: 'heart',
        title: 'Tam Esneklik ve Rehberlik',
        desc: 'Eğitmen Khadeja Ibrahim eşliğinde tamamen isteğe bağlı.',
      },
    ],
    bookingBadge: 'Sonraki Adım • Özel Google Meet Görüşmesi',
    bookingTitleStart: 'Bilgilerinizi Girin & ',
    bookingTitleGold: 'Uygun Saatinizi Seçin',
    bookingSub:
      'Hesabınızı 24 saat içinde inceleyip tüm detayları şeffafça paylaşacağımız özel Google Meet bağlantısını gönderiyoruz.',
    nameLabel: 'Ad Soyad *',
    namePlaceholder: 'Adınızı ve soyadınızı yazın',
    countryLabel: 'Ülke *',
    accountLabel: 'Ana Sosyal Medya Linkiniz (Instagram / TikTok / YouTube) *',
    nicheLabel: 'İçerik Alanı',
    followersLabel: 'Yaklaşık Takipçi Sayısı',
    legalNote:
      'Not: Bu form yalnızca tanışma toplantısı talebidir; katılım veya paylaşım zorunluluğu yoktur. Komisyonlar resmi plana tabidir.',
    footerNote: 'Özel Davet Portalı — Eğitmen Khadeja Ibrahim (DXN SMIP)',
    directWa: 'WhatsApp ile Doğrudan İletişim',
  },
} as const;

type ParsedVideo =
  | { kind: 'iframe'; src: string }
  | { kind: 'mp4'; src: string }
  | { kind: 'none' };

function parseVideoUrl(rawUrl: string): ParsedVideo {
  const url = rawUrl.trim();
  if (!url) return { kind: 'none' };

  // Direct local or remote video file
  if (/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url)) {
    return { kind: 'mp4', src: url };
  }

  // YouTube (watch, youtu.be, shorts, embed)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/,
  );
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?title=0&byline=0&portrait=0`,
    };
  }

  // Google Drive preview
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
  if (driveMatch) {
    return {
      kind: 'iframe',
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  // Fallback iframe for other valid embed URLs
  return { kind: 'iframe', src: url };
}

function getDefaultTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getTodayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getDetectedTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

function formatHourDisplay(hhmm: string, lang: LangCode): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = mStr || '00';
  if (Number.isNaN(h)) return hhmm;
  if (lang === 'tr') return `${String(h).padStart(2, '0')}:${m}`;
  const isPm = h >= 12;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  if (lang === 'ar') return `${h12}:${m} ${isPm ? 'مساءً' : 'صباحاً'}`;
  return `${h12}:${m} ${isPm ? 'PM' : 'AM'}`;
}

const QUICK_HOURS = ['11:00', '14:00', '18:00', '20:00', '21:30'];

function HighlightIcon({ name }: { name: string }) {
  if (name === 'shield') return <ShieldCheck className="h-5 w-5 text-[#F5E09B]" />;
  if (name === 'store') return <Store className="h-5 w-5 text-[#34D399]" />;
  if (name === 'truck') return <Truck className="h-5 w-5 text-[#F5E09B]" />;
  return <HeartHandshake className="h-5 w-5 text-[#34D399]" />;
}

export function PrivateVipPage() {
  const { lang, setLang, theme, toggleTheme, t, isRtl } = useApp();
  const c = VIP_COPY[lang];

  const [fullName, setFullName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [country, setCountry] = useState<string>(t.apply.countries[0]);
  const [accountUrl, setAccountUrl] = useState('');
  const [niche, setNiche] = useState<string>(t.apply.niches[0]);
  const [followersTier, setFollowersTier] = useState<string>(t.apply.tiers[1]);
  const [meetDate, setMeetDate] = useState<string>(() => getDefaultTomorrowIso());
  const [meetHour, setMeetHour] = useState<string>('20:00');
  const detectedTz = getDetectedTimezone();
  const autoTzOption = detectedTz ? `${t.apply.meetTzAutoPrefix} (${detectedTz})` : '';
  const [meetTimezone, setMeetTimezone] = useState<string>(
    () => (detectedTz ? `${t.apply.meetTzAutoPrefix} (${detectedTz})` : t.apply.meetTzOptions[0]),
  );
  const [sendChannel, setSendChannel] = useState<'email' | 'whatsapp'>('email');
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const todayIso = getTodayIso();
  const parsedVideo = parseVideoUrl(BRAND_CONFIG.vipVideoUrl);
  const formattedHour = formatHourDisplay(meetHour, lang);
  const formattedSchedule = `${meetDate} • ${formattedHour} (${meetTimezone})`;

  useEffect(() => {
    document.title = c.pageTitle;
    // Keep this private page unlisted from search engines
    let robotsMeta = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.name = 'robots';
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.content = 'noindex, nofollow';
  }, [c.pageTitle]);

  useEffect(() => {
    setCountry(t.apply.countries[0]);
    setNiche(t.apply.niches[0]);
    setFollowersTier(t.apply.tiers[1]);
    setMeetTimezone(
      detectedTz ? `${t.apply.meetTzAutoPrefix} (${detectedTz})` : t.apply.meetTzOptions[0],
    );
  }, [lang, detectedTz, t.apply.countries, t.apply.niches, t.apply.tiers, t.apply.meetTzAutoPrefix, t.apply.meetTzOptions]);

  const scrollToBooking = () => {
    document.getElementById('vip-booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (sendChannel === 'whatsapp') {
      const message =
        lang === 'en'
          ? [
              'Hello Coach Khadeja Ibrahim,',
              'I watched the private briefing page and would like to book a Google Meet session (DXN SMIP):',
              '',
              `• Full Name: ${fullName.trim()}`,
              `• Country: ${country}`,
              `• Main Account: ${accountUrl.trim()}`,
              `• Content Niche: ${niche}`,
              `• Approx. Followers: ${followersTier}`,
              `• Preferred Google Meet Date: ${meetDate}`,
              `• Preferred Time: ${formattedHour}`,
              `• Timezone: ${meetTimezone}`,
            ].join('\n')
          : lang === 'tr'
            ? [
                'Merhaba Eğitmen Khadeja Ibrahim,',
                'Özel tanıtım sayfasını inceledim ve Google Meet görüşmesi talep ediyorum (DXN SMIP):',
                '',
                `• Ad Soyad: ${fullName.trim()}`,
                `• Ülke: ${country}`,
                `• Ana Hesap Linki: ${accountUrl.trim()}`,
                `• İçerik Alanı: ${niche}`,
                `• Takipçi Sayısı: ${followersTier}`,
                `• Tercih Edilen Tarih: ${meetDate}`,
                `• Tercih Edilen Saat: ${formattedHour}`,
                `• Saat Dilimi: ${meetTimezone}`,
              ].join('\n')
            : [
                'السلام عليكم أستاذة خديجة إبراهيم،',
                'اطّلعت على صفحة الدعوة الخاصة وأرغب بحجز لقاء تعريفي عبر Google Meet (برنامج DXN SMIP):',
                '',
                `• الاسم الكامل: ${fullName.trim()}`,
                `• الدولة: ${country}`,
                `• رابط الحساب الرئيسي: ${accountUrl.trim()}`,
                `• مجال المحتوى: ${niche}`,
                `• عدد المتابعين التقريبي: ${followersTier}`,
                `• التاريخ المناسب للقاء Google Meet: ${meetDate}`,
                `• الساعة المناسبة: ${formattedHour}`,
                `• التوقيت المحلي: ${meetTimezone}`,
                '',
                'أتطلع لتأكيد الموعد والحديث معك قريباً.',
              ].join('\n');

      setStatusMessage({ type: 'success', text: t.apply.submittedMsg });
      window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
      return;
    }

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          applicantEmail: applicantEmail.trim(),
          country,
          accountUrl: accountUrl.trim(),
          niche,
          followers: followersTier,
          meetDate,
          meetHour: formattedHour,
          meetTimezone,
          meetTime: formattedSchedule,
          lang,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (res.ok && data.ok) {
        setStatusMessage({ type: 'success', text: t.apply.emailSentMsg });
        setFullName('');
        setApplicantEmail('');
        setAccountUrl('');
      } else {
        setStatusMessage({ type: 'error', text: t.apply.emailErrorMsg });
      }
    } catch {
      setStatusMessage({ type: 'error', text: t.apply.emailErrorMsg });
    } finally {
      setSending(false);
    }
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="relative min-h-screen overflow-x-clip text-[#F4F0FC]">
      {/* Ambient Royal Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_-8%,rgba(124,77,255,0.22),transparent_68%),radial-gradient(circle_at_85%_30%,rgba(212,175,55,0.1),transparent_42%),radial-gradient(circle_at_12%_78%,rgba(16,185,129,0.08),transparent_42%)]"
      />

      {/* Minimal Executive Top Bar */}
      <header className="relative z-20 mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 pt-5 pb-3 sm:px-6 sm:pt-7">
        <div className="flex items-center gap-3">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center sm:h-14 sm:w-14">
            <div className="conic-gold-halo absolute inset-0" aria-hidden="true" />
            <div className="relative h-[44px] w-[44px] overflow-hidden rounded-full bg-[#120826] sm:h-[50px] sm:w-[50px]">
              <img
                src={BRAND_CONFIG.logoPath}
                alt={t.ownerName}
                className="logo-blend h-full w-full scale-105 object-cover"
              />
            </div>
          </div>
          <div className="leading-tight">
            <div className="font-display text-sm font-black text-gold-gradient sm:text-base">
              {t.ownerName}
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#D8CEF2]/80">
              <Lock className="h-3 w-3 text-[#F5E09B]" />
              <span>DXN SMIP</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#1B0D38]/80 p-0.5 backdrop-blur-md">
            {(['ar', 'en', 'tr'] as LangCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-extrabold transition-colors ${
                  lang === code
                    ? 'bg-gradient-to-l from-[#F5E09B] to-[#D4AF37] text-[#120826]'
                    : 'text-[#D8CEF2]/80 hover:text-white'
                }`}
              >
                {code === 'ar' ? 'ع' : code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#1B0D38]/80 text-[#F5E09B] backdrop-blur-md transition-colors hover:border-[#F5E09B]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-4 pb-16 sm:px-6">
        {/* Hero Intro + Video Section */}
        <section className="pt-6 pb-8 text-center sm:pt-10 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#231147]/75 px-4 py-1.5 text-xs font-bold text-[#F5E09B] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{c.badge}</span>
            </span>

            <h1 className="font-hero mt-5 text-2xl leading-[1.35] font-black text-white sm:text-4xl lg:text-5xl">
              {c.h1Start}
              <br />
              <span className="text-gold-gradient">{c.h1Gold}</span>
            </h1>

            <p className="mx-auto mt-3.5 max-w-2xl text-sm leading-relaxed text-[#D8CEF2]/85 sm:text-base">
              {c.subtitle}
            </p>
          </motion.div>

          {/* Luxury 16:9 Video Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="glass-card-gold mx-auto mt-7 max-w-4xl overflow-hidden rounded-3xl p-2 sm:mt-9 sm:p-3"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-[#0D051C]">
              {parsedVideo.kind === 'iframe' && (
                <iframe
                  src={parsedVideo.src}
                  title={c.videoBadge}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              )}

              {parsedVideo.kind === 'mp4' && (
                <video
                  src={parsedVideo.src}
                  poster={BRAND_CONFIG.logoPath}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain bg-[#090314]"
                />
              )}

              {parsedVideo.kind === 'none' && (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_40%,rgba(55,28,112,0.85),#0B0418_72%)] px-6 text-center">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#1C0D3A]/85 px-3.5 py-1 text-[11px] font-bold text-[#F5E09B]">
                    <Video className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>{c.videoBadge}</span>
                  </div>

                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#F5E09B]/55 bg-gradient-to-br from-[#D4AF37]/30 to-[#231147]/90 shadow-[0_0_45px_rgba(212,175,55,0.35)] sm:h-24 sm:w-24">
                    <div className="absolute inset-0 animate-ping rounded-full border border-[#F5E09B]/25" />
                    <Play className="h-8 w-8 translate-x-[-1px] fill-[#F5E09B] text-[#F5E09B] sm:h-10 sm:w-10" />
                  </div>

                  <h2 className="font-display mt-5 text-base font-extrabold text-white sm:text-xl">
                    {c.videoPlaceholderTitle}
                  </h2>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-[#D8CEF2]/80 sm:text-sm">
                    {c.videoPlaceholderDesc}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          <button
            type="button"
            onClick={scrollToBooking}
            className="btn-gold mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold sm:text-base"
          >
            <span>{c.watchBtn}</span>
            <ArrowDown className="h-4 w-4" />
          </button>
        </section>

        {/* Minimal 4-Point Summary */}
        <section className="py-6 sm:py-8">
          <h2 className="font-display mb-5 text-center text-lg font-extrabold text-white sm:text-xl">
            {c.highlightsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {c.highlights.map((item) => (
              <div
                key={item.title}
                className="glass-card flex flex-col items-start rounded-2xl p-4 sm:p-5"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#1B0D38]/90">
                  <HighlightIcon name={item.icon} />
                </div>
                <h3 className="font-display text-sm font-extrabold text-white sm:text-[15px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8CEF2]/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Google Meet Booking Section */}
        <section id="vip-booking" className="scroll-mt-6 py-8 sm:py-12">
          <div className="glass-card-gold mx-auto max-w-3xl rounded-3xl p-5 sm:p-9">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-3.5 py-1 text-xs font-extrabold text-[#10B981]">
                  <Video className="h-3.5 w-3.5" />
                  <span>{c.bookingBadge}</span>
                </div>
                <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
                  {c.bookingTitleStart}
                  <span className="text-gold-gradient">{c.bookingTitleGold}</span>
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#D8CEF2]/85 sm:text-sm">
                  {c.bookingSub}
                </p>
              </div>
              <DxnOfficialLogo className="h-14 w-14 shrink-0 sm:h-16 sm:w-16" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="vipFullName" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                    {c.nameLabel}
                  </label>
                  <input
                    id="vipFullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={c.namePlaceholder}
                    className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/85 px-4 py-3 text-sm text-white placeholder-[#9B8CC4]/60 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                  />
                </div>

                <div>
                  <label htmlFor="vipCountry" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                    {c.countryLabel}
                  </label>
                  <select
                    id="vipCountry"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                  >
                    {t.apply.countries.map((ct) => (
                      <option key={ct} value={ct} className="bg-[#120826]">
                        {ct}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="vipAccountUrl" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                  {c.accountLabel}
                </label>
                <input
                  id="vipAccountUrl"
                  type="text"
                  required
                  dir="ltr"
                  value={accountUrl}
                  onChange={(e) => setAccountUrl(e.target.value)}
                  placeholder="https://instagram.com/yourhandle"
                  className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/85 px-4 py-3 text-left text-sm text-white placeholder-[#9B8CC4]/60 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="vipNiche" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                    {c.nicheLabel}
                  </label>
                  <select
                    id="vipNiche"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                  >
                    {t.apply.niches.map((n) => (
                      <option key={n} value={n} className="bg-[#120826]">
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="vipFollowers" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                    {c.followersLabel}
                  </label>
                  <select
                    id="vipFollowers"
                    value={followersTier}
                    onChange={(e) => setFollowersTier(e.target.value)}
                    className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                  >
                    {t.apply.tiers.map((tier) => (
                      <option key={tier} value={tier} className="bg-[#120826]">
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date, Time & Local Timezone Picker */}
              <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#120826]/65 p-4">
                <div className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-[#F5E09B]">
                  <Clock className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>{t.apply.meetTimeLabel}</span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="vipMeetDate"
                      className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-[#EFE9FA]"
                    >
                      <Calendar className="h-3.5 w-3.5 text-[#F5E09B]" />
                      <span>{t.apply.meetDateLabel}</span>
                    </label>
                    <input
                      id="vipMeetDate"
                      type="date"
                      required
                      min={todayIso}
                      dir="ltr"
                      value={meetDate}
                      onChange={(e) => setMeetDate(e.target.value)}
                      className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#1B0D38]/90 px-3.5 py-2.5 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="vipMeetHour"
                      className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-[#EFE9FA]"
                    >
                      <Clock className="h-3.5 w-3.5 text-[#F5E09B]" />
                      <span>{t.apply.meetHourLabel}</span>
                    </label>
                    <input
                      id="vipMeetHour"
                      type="time"
                      required
                      dir="ltr"
                      value={meetHour}
                      onChange={(e) => setMeetHour(e.target.value)}
                      className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#1B0D38]/90 px-3.5 py-2.5 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                    />
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {QUICK_HOURS.map((hr) => {
                    const active = meetHour === hr;
                    return (
                      <button
                        key={hr}
                        type="button"
                        onClick={() => setMeetHour(hr)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-all ${
                          active
                            ? 'border-[#F5E09B] bg-[#D4AF37]/25 text-[#F5E09B]'
                            : 'border-white/12 bg-[#120826]/70 text-[#D8CEF2]/80 hover:border-[#D4AF37]/40'
                        }`}
                      >
                        {formatHourDisplay(hr, lang)}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3">
                  <label
                    htmlFor="vipMeetTz"
                    className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-[#EFE9FA]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#34D399]" />
                    <span>{t.apply.meetTzLabel}</span>
                  </label>
                  <select
                    id="vipMeetTz"
                    value={meetTimezone}
                    onChange={(e) => setMeetTimezone(e.target.value)}
                    className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#1B0D38]/95 px-3.5 py-2.5 text-xs font-semibold text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 sm:text-sm"
                  >
                    {autoTzOption && (
                      <option value={autoTzOption} className="bg-[#120826]">
                        {autoTzOption}
                      </option>
                    )}
                    {t.apply.meetTzOptions.map((tz) => (
                      <option key={tz} value={tz} className="bg-[#120826]">
                        {tz}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Channel Selector with Email Field Smoothly BELOW the Buttons */}
              <div className="rounded-2xl border border-[#D4AF37]/28 bg-[#120826]/65 p-4">
                <div className="font-display mb-2.5 text-xs font-extrabold text-[#F5E09B] sm:text-sm">
                  {t.apply.sendMethodLabel}
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setSendChannel('email')}
                    className={`font-display flex cursor-pointer items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-extrabold transition-all sm:text-sm ${
                      sendChannel === 'email'
                        ? 'border-[#F5E09B] bg-[#D4AF37]/25 text-[#F5E09B] shadow-[0_0_18px_rgba(212,175,55,0.28)]'
                        : 'border-white/12 bg-[#120826]/70 text-[#D8CEF2]/85 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>{t.apply.sendViaEmail}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSendChannel('whatsapp')}
                    className={`font-display flex cursor-pointer items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-extrabold transition-all sm:text-sm ${
                      sendChannel === 'whatsapp'
                        ? 'border-[#10B981] bg-[#10B981]/20 text-[#10B981] shadow-[0_0_18px_rgba(16,185,129,0.28)]'
                        : 'border-white/12 bg-[#120826]/70 text-[#D8CEF2]/85 hover:border-[#10B981]/40'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.apply.sendViaWhatsapp}</span>
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {sendChannel === 'email' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 14 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <label
                        htmlFor="vipEmail"
                        className="font-display mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#EFE9FA] sm:text-[13px]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#F5E09B]" />
                        <span>{t.apply.emailLabel}</span>
                      </label>
                      <input
                        id="vipEmail"
                        type="email"
                        required
                        dir="ltr"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder={t.apply.emailPlaceholder}
                        className="w-full rounded-xl border border-[#D4AF37]/35 bg-[#1B0D38]/90 px-4 py-3 text-left text-sm font-medium text-white placeholder-[#B9AAD9]/65 outline-none transition-all focus:border-[#F5E09B] focus:ring-2 focus:ring-[#D4AF37]/30"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <p className="text-[11px] leading-relaxed text-[#D8CEF2]/70">{c.legalNote}</p>

              <button
                type="submit"
                disabled={sending}
                className="btn-gold mt-2 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-extrabold disabled:opacity-60"
              >
                <Send className="h-5 w-5" />
                <span>{sending ? t.apply.sendingBtn : t.apply.submitBtn}</span>
              </button>

              {statusMessage && (
                <div
                  className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-center text-xs font-bold ${
                    statusMessage.type === 'success'
                      ? 'border-[#10B981]/35 bg-[#10B981]/12 text-[#10B981]'
                      : 'border-rose-400/35 bg-rose-500/12 text-rose-400'
                  }`}
                >
                  {statusMessage.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Slim Private Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0D051C]/90 py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 text-center sm:flex-row sm:px-6 sm:text-start">
          <div className="text-xs font-semibold text-[#D8CEF2]/75">
            {c.footerNote} •{' '}
            <a
              href={`mailto:${BRAND_CONFIG.email}`}
              dir="ltr"
              className="text-[#F5E09B] hover:underline"
            >
              {BRAND_CONFIG.email}
            </a>
          </div>
          <a
            href={buildWhatsAppUrl(t.hero.waGreeting)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-4 py-1.5 text-xs font-bold text-[#10B981] transition-colors hover:bg-[#10B981] hover:text-[#071B15]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>{c.directWa}</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
