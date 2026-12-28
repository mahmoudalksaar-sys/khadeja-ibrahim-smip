import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Send,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  HelpCircle,
  Share2,
  Check,
  Mail,
  UserPlus,
  ExternalLink,
  Video,
  Clock,
  Calendar,
  Globe,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { useApp } from '../context/AppContext';

function getDefaultTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDetectedTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    return '';
  }
}

function formatHourDisplay(hhmm: string, lang: 'ar' | 'en' | 'tr'): string {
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

export function FaqAndApplySection() {
  const { t, lang, isRtl } = useApp();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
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
  const [copied, setCopied] = useState(false);

  const todayIso = getTodayIso();

  useEffect(() => {
    setCountry(t.apply.countries[0]);
    setNiche(t.apply.niches[0]);
    setFollowersTier(t.apply.tiers[1]);
    setMeetTimezone(
      detectedTz ? `${t.apply.meetTzAutoPrefix} (${detectedTz})` : t.apply.meetTzOptions[0],
    );
  }, [lang, detectedTz, t.apply.countries, t.apply.niches, t.apply.tiers, t.apply.meetTzAutoPrefix, t.apply.meetTzOptions]);

  const handleShare = async () => {
    const shareData = {
      title: `${t.ownerName} | DXN SMIP`,
      text: t.hero.line3,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fall back to copy
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Ignore clipboard errors
    }
  };

  const formattedHour = formatHourDisplay(meetHour, lang);
  const formattedSchedule = `${meetDate} • ${formattedHour} (${meetTimezone})`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (sendChannel === 'whatsapp') {
      const message =
        lang === 'en'
          ? [
              'Hello Coach Khadeja Ibrahim,',
              'I would like to book a Google Meet session / apply for DXN SMIP:',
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
                'DXN SMIP için Google Meet görüşmesi talep ediyorum:',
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
                'أرغب بحجز لقاء تعريفي عبر Google Meet والتقديم لبرنامج دعم المؤثرين من DXN (SMIP):',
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
                'أتطلع لتوجيهك الكريم لبدء الرحلة.',
              ].join('\n');

      setStatusMessage({ type: 'success', text: t.apply.submittedMsg });
      window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
      return;
    }

    // Send luxury HTML email cards via our Cloudflare Worker Resend API (/api/contact)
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
    <>
      {/* FAQ Section */}
      <section id="faq" className="relative z-10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
              <HelpCircle className="h-3.5 w-3.5" />
              {t.faq.badge}
            </span>
            <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl">
              {t.faq.h2Start}
              <span className="text-gold-gradient">{t.faq.h2Gold}</span>
            </h2>
          </motion.div>

          <div className="mt-10 space-y-3.5">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'glass-card-gold border-[#D4AF37]/45'
                      : 'glass-card border-white/10 hover:border-[#D8CEF2]/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4.5 sm:px-6 ${
                      isRtl ? 'text-right' : 'text-left'
                    }`}
                  >
                    <span className="font-display text-base font-bold text-white sm:text-lg">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F5E09B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-white/10 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-[#D8CEF2]/85 sm:px-6">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Split Application Section (Coach Khadeja Bio + Smart WhatsApp Form) */}
      <section id="apply" className="relative z-10 py-12 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Coach Khadeja Ibrahim Executive Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="glass-card-gold flex flex-col justify-between rounded-3xl p-6 sm:p-9 lg:col-span-5"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#120826]/70 px-3.5 py-1 text-xs font-bold text-[#F5E09B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.apply.supervision}
                </div>

                {/* Official Co-Branded Identity */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/65 p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative flex h-[84px] w-[84px] shrink-0 items-center justify-center">
                      <div className="conic-gold-halo absolute inset-0" aria-hidden="true" />
                      <div className="relative h-[78px] w-[78px] overflow-hidden rounded-full bg-[#120826] shadow-[0_0_28px_rgba(212,175,55,0.3)]">
                        <img
                          src={BRAND_CONFIG.logoPath}
                          alt={t.ownerName}
                          className="logo-blend h-full w-full scale-105 object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-black text-gold-gradient sm:text-2xl">
                        {t.ownerName}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#D8CEF2]/80">
                        Khadeja Ibrahim • ENTREPRENEURSHIP
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-1">
                    <DxnOfficialLogo className="h-16 w-16" />
                    <span className="text-[10px] font-bold text-[#F5E09B]/85">
                      {t.apply.partnerTag}
                    </span>
                  </div>
                </div>

                <blockquote className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/70 p-5 text-sm leading-relaxed font-medium text-[#EFE9FA] sm:text-base">
                  {t.apply.quote}
                </blockquote>

                <ul className="mt-6 space-y-3 text-sm text-[#D8CEF2]/85">
                  {t.apply.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Official Direct Email */}
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="mt-5 flex items-center justify-between gap-2 rounded-2xl border border-[#D4AF37]/30 bg-[#120826]/70 px-4 py-3 text-xs font-bold text-[#EFE9FA] transition-all hover:border-[#F5E09B] sm:text-sm"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#F5E09B]" />
                    <span dir="ltr">{BRAND_CONFIG.email}</span>
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#F5E09B]/80" />
                </a>
              </div>

              {/* Action Buttons: Luxury Instant DXN Registration + Direct WhatsApp + Share */}
              <div className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                <a
                  href={BRAND_CONFIG.instantRegisterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-register-luxury flex w-full flex-col items-center justify-center rounded-2xl px-5 py-3.5 text-center"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold sm:text-base">
                    <UserPlus className="h-5 w-5" />
                    <span>{t.apply.instantRegisterBtn}</span>
                    <ExternalLink className="h-4 w-4" />
                  </span>
                  <span className="mt-0.5 text-[11px] font-medium text-white/90">
                    {t.apply.instantRegisterSub}
                  </span>
                </a>

                <a
                  href={buildWhatsAppUrl(t.hero.waGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/12 px-5 py-3 text-sm font-bold text-[#10B981] transition-all hover:bg-[#10B981] hover:text-[#071B15]"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>{t.apply.directWaBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/30 bg-white/5 px-5 py-2.5 text-xs font-bold text-[#F5E09B] transition-all hover:border-[#F5E09B] hover:bg-[#D4AF37]/15 sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#10B981]" />
                      <span className="text-[#10B981]">{t.apply.copiedMsg}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>{t.apply.shareBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Unified Google Meet & Application Card (Email OR WhatsApp choice + Single Submit Button) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card-gold flex flex-col justify-between rounded-3xl p-6 sm:p-9 lg:col-span-7"
            >
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#10B981]/35 bg-[#10B981]/12 px-3.5 py-1 text-xs font-extrabold text-[#10B981]">
                  <Video className="h-3.5 w-3.5" />
                  <span>{t.apply.meetBadge}</span>
                </div>

                <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
                  {t.apply.formTitleStart}
                  <span className="text-gold-gradient">{t.apply.formTitleGold}</span>
                </h2>
                <p className="mt-2 text-sm text-[#D8CEF2]/80">{t.apply.formSub}</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                        {t.apply.nameLabel}
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.apply.namePlaceholder}
                        className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/85 px-4 py-3 text-sm text-white placeholder-[#9B8CC4]/60 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                      />
                    </div>

                    <div>
                      <label htmlFor="country" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                        {t.apply.countryLabel}
                      </label>
                      <select
                        id="country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                      >
                        {t.apply.countries.map((c) => (
                          <option key={c} value={c} className="bg-[#120826]">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="accountUrl" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                      {t.apply.accountLabel}
                    </label>
                    <input
                      id="accountUrl"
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
                      <label htmlFor="niche" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                        {t.apply.nicheLabel}
                      </label>
                      <select
                        id="niche"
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
                      <label htmlFor="followersTier" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                        {t.apply.followersLabel}
                      </label>
                      <select
                        id="followersTier"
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

                  {/* Preferred Google Meet Date, Exact Time & Local Timezone */}
                  <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#120826]/65 p-4">
                    <div className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-[#F5E09B]">
                      <Clock className="h-3.5 w-3.5 text-[#34D399]" />
                      <span>{t.apply.meetTimeLabel}</span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="meetDate"
                          className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-[#EFE9FA]"
                        >
                          <Calendar className="h-3.5 w-3.5 text-[#F5E09B]" />
                          <span>{t.apply.meetDateLabel}</span>
                        </label>
                        <input
                          id="meetDate"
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
                          htmlFor="meetHour"
                          className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-[#EFE9FA]"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#F5E09B]" />
                          <span>{t.apply.meetHourLabel}</span>
                        </label>
                        <input
                          id="meetHour"
                          type="time"
                          required
                          dir="ltr"
                          value={meetHour}
                          onChange={(e) => setMeetHour(e.target.value)}
                          className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#1B0D38]/90 px-3.5 py-2.5 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                        />
                      </div>
                    </div>

                    {/* Quick 1-Tap Popular Hours */}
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

                    {/* Local Timezone Selector */}
                    <div className="mt-3">
                      <label
                        htmlFor="meetTimezone"
                        className="mb-1 flex items-center gap-1.5 text-[11px] font-bold text-[#EFE9FA]"
                      >
                        <Globe className="h-3.5 w-3.5 text-[#34D399]" />
                        <span>{t.apply.meetTzLabel}</span>
                      </label>
                      <select
                        id="meetTimezone"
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

                  {/* Delivery Channel Selector: Email (In-Site) OR WhatsApp */}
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

                    {/* Email Input Appears Smoothly Below the Channel Buttons */}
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
                            htmlFor="applicantEmail"
                            className="font-display mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#EFE9FA] sm:text-[13px]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#F5E09B]" />
                            <span>{t.apply.emailLabel}</span>
                          </label>
                          <input
                            id="applicantEmail"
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

                  <p className="text-[11px] leading-relaxed text-[#D8CEF2]/70">
                    {t.apply.legalNote}
                  </p>

                  {/* Single Unified Submit Button */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-gold mt-2 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-extrabold disabled:opacity-60"
                  >
                    <Send className="h-5 w-5" />
                    <span>{sending ? t.apply.sendingBtn : t.apply.submitBtn}</span>
                  </button>

                  {statusMessage && (
                    <p
                      className={`rounded-xl border px-4 py-3 text-center text-xs font-bold ${
                        statusMessage.type === 'success'
                          ? 'border-[#10B981]/35 bg-[#10B981]/12 text-[#10B981]'
                          : 'border-rose-400/35 bg-rose-500/12 text-rose-400'
                      }`}
                    >
                      {statusMessage.text}
                    </p>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Executive Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0D051C]/90 pt-10 pb-20 sm:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-start lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={t.ownerName}
              className="h-10 w-10 rounded-full border border-[#D4AF37]/40 object-cover"
            />
            <div>
              <div className="font-display text-sm font-extrabold text-gold-gradient">
                {t.ownerName} • {BRAND_CONFIG.taglineEn}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#D8CEF2]/75 sm:justify-start">
                <span>{t.brandSubtitle}</span>
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-1 font-semibold text-[#F5E09B] hover:underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {BRAND_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          <p className="max-w-lg text-[11px] leading-relaxed text-[#D8CEF2]/60">
            {t.apply.footerNote}
          </p>
        </div>
      </footer>
    </>
  );
}
