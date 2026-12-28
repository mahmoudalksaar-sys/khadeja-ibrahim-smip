import { useEffect, useState, type FormEvent } from 'react';
import {
  Lock,
  Send,
  Video,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sparkles,
  ArrowRight,
  CalendarClock,
  Eye,
} from 'lucide-react';

const PASSCODE_STORAGE_KEY = 'khadeja-vip-invite-passcode';
const OWNER_EMAIL = 'ki@khadija-ibrahim.com';
const OWNER_NAME_AR = 'المدربة خديجة إبراهيم';

type InviteLang = 'ar' | 'en' | 'tr';

export function AdminInvitePage() {
  const [passcode, setPasscode] = useState('');
  const [rememberCode, setRememberCode] = useState(true);
  const [creatorName, setCreatorName] = useState('');
  const [creatorEmail, setCreatorEmail] = useState('');
  const [meetDate, setMeetDate] = useState('');
  const [meetTime, setMeetTime] = useState('');
  const [timezone, setTimezone] = useState('بتوقيت مكة المكرمة / إسطنبول (GMT+3)');
  const [meetUrl, setMeetUrl] = useState('');
  const [personalNote, setPersonalNote] = useState('');
  const [inviteLang, setInviteLang] = useState<InviteLang>('ar');

  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = 'لوحة إرسال دعوة Google Meet الفخمة | المدربة خديجة إبراهيم';

    const params = new URLSearchParams(window.location.search);
    if (params.get('name')) setCreatorName(params.get('name') || '');
    if (params.get('email')) setCreatorEmail(params.get('email') || '');
    if (params.get('date')) setMeetDate(params.get('date') || '');
    if (params.get('time')) setMeetTime(params.get('time') || '');
    if (params.get('tz')) setTimezone(params.get('tz') || '');

    const qLang = params.get('lang');
    if (qLang === 'en') {
      setInviteLang('en');
      setTimezone('Mecca / Istanbul Time (GMT+3)');
    } else if (qLang === 'tr') {
      setInviteLang('tr');
      setTimezone('İstanbul / Mekke Saati (GMT+3)');
    }

    try {
      const saved = window.localStorage.getItem(PASSCODE_STORAGE_KEY);
      if (saved) setPasscode(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleLangSwitch = (next: InviteLang) => {
    setInviteLang(next);
    if (next === 'en') {
      setTimezone('Mecca / Istanbul Time (GMT+3)');
    } else if (next === 'tr') {
      setTimezone('İstanbul / Mekke Saati (GMT+3)');
    } else {
      setTimezone('بتوقيت مكة المكرمة / إسطنبول (GMT+3)');
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSentTo(null);
    setSending(true);

    try {
      const res = await fetch('/api/send-invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          passcode: passcode.trim(),
          creatorName: creatorName.trim(),
          creatorEmail: creatorEmail.trim(),
          meetUrl: meetUrl.trim(),
          meetDate: meetDate.trim(),
          meetTime: meetTime.trim(),
          timezone: timezone.trim(),
          personalNote: personalNote.trim(),
          lang: inviteLang,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; code?: string };

      if (res.ok && data.ok) {
        if (rememberCode) {
          try {
            window.localStorage.setItem(PASSCODE_STORAGE_KEY, passcode.trim());
          } catch {
            // Ignore storage errors
          }
        }
        setSentTo(creatorEmail.trim());
      } else if (res.status === 401 || data.code === 'UNAUTHORIZED') {
        setErrorMsg('كلمة السر غير صحيحة. يرجى التأكد من كلمة السر والمحاولة مرة أخرى.');
      } else if (data.code === 'NOT_CONFIGURED') {
        setErrorMsg('لم يتم ضبط كلمة السر على السيرفر بعد. يرجى تفعيل ADMIN_INVITE_PASSCODE.');
      } else if (data.code === 'VALIDATION_ERROR') {
        setErrorMsg('يرجى التأكد من ملء الاسم، البريد الإلكتروني، التاريخ، الوقت، ورابط Google Meet.');
      } else {
        setErrorMsg('تعذّر إرسال الدعوة حالياً. يرجى المحاولة مرة أخرى بعد ثوانٍ.');
      }
    } catch {
      setErrorMsg('تعذّر الاتصال بالسيرفر. تحقق من الاتصال بالإنترنت وحاول مجدداً.');
    } finally {
      setSending(false);
    }
  };

  const isPreviewAr = inviteLang === 'ar';
  const isPreviewTr = inviteLang === 'tr';

  return (
    <div
      dir="rtl"
      className="relative min-h-screen bg-[#0B0418] px-4 py-8 text-[#F4F0FC] sm:px-6 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(139,92,246,0.18),transparent_48%),radial-gradient(circle_at_82%_82%,rgba(212,175,55,0.13),transparent_48%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src="/logo.jpg"
              alt={OWNER_NAME_AR}
              className="h-12 w-12 rounded-full border-2 border-[#D4AF37]/75 object-cover shadow-[0_0_24px_rgba(212,175,55,0.3)]"
            />
            <div>
              <h1 className="text-xl font-extrabold text-white sm:text-2xl">
                لوحة إرسال دعوة{' '}
                <span className="bg-gradient-to-l from-[#F5E09B] via-[#D4AF37] to-[#F5E09B] bg-clip-text text-transparent">
                  Google Meet الفخمة
                </span>
              </h1>
              <p className="text-xs text-[#C7B9E6]">
                إرسال رسمي باسم {OWNER_NAME_AR} •{' '}
                <span dir="ltr" className="font-semibold text-[#F5E09B]">
                  {OWNER_EMAIL}
                </span>
              </p>
            </div>
          </div>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#1C0D3A]/85 px-4 py-2 text-xs font-bold text-[#F5E09B] transition-colors hover:border-[#D4AF37]"
          >
            <ArrowRight className="h-4 w-4" />
            <span>العودة للموقع الرئيسي</span>
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-[26px] border border-[#D4AF37]/35 bg-[#120826]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#231147] px-3.5 py-1.5 text-xs font-bold text-[#F5E09B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#34D399]" />
                  <span>بطاقة رد ودعوة VIP مخصّصة</span>
                </div>

                {/* Language Switcher */}
                <div className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#1B0D38] p-1">
                  {(['ar', 'en', 'tr'] as InviteLang[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => handleLangSwitch(code)}
                      className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition-colors ${
                        inviteLang === code
                          ? 'bg-gradient-to-l from-[#F5E09B] to-[#D4AF37] text-[#120826]'
                          : 'text-[#C7B9E6] hover:text-white'
                      }`}
                    >
                      {code === 'ar' ? 'العربية' : code === 'en' ? 'English' : 'Türkçe'}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Passcode Box */}
                <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#1B0D38]/85 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="passcode"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#F5E09B]"
                    >
                      <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
                      <span>كلمة السر الخاصة بالمدربة *</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-[11px] text-[#C7B9E6]">
                      <input
                        type="checkbox"
                        checked={rememberCode}
                        onChange={(e) => setRememberCode(e.target.checked)}
                        className="accent-[#D4AF37]"
                      />
                      <span>حفظ كلمة السر على هذا الجهاز</span>
                    </label>
                  </div>
                  <input
                    id="passcode"
                    type="password"
                    required
                    dir="ltr"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="••••••••"
                    className="mt-2.5 w-full rounded-xl border border-[#D4AF37]/25 bg-[#120826] px-4 py-2.5 text-left text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Creator Name & Email */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="creatorName"
                      className="mb-1.5 block text-xs font-semibold text-[#D8CEF2]"
                    >
                      اسم المؤثر *
                    </label>
                    <input
                      id="creatorName"
                      type="text"
                      required
                      value={creatorName}
                      onChange={(e) => setCreatorName(e.target.value)}
                      placeholder="مثال: سارة الأحمد"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#1B0D38]/75 px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="creatorEmail"
                      className="mb-1.5 block text-xs font-semibold text-[#D8CEF2]"
                    >
                      البريد الإلكتروني للمؤثر *
                    </label>
                    <input
                      id="creatorEmail"
                      type="email"
                      required
                      dir="ltr"
                      value={creatorEmail}
                      onChange={(e) => setCreatorEmail(e.target.value)}
                      placeholder="creator@gmail.com"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#1B0D38]/75 px-4 py-3 text-left text-sm text-white outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Google Meet URL */}
                <div>
                  <label
                    htmlFor="meetUrl"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#34D399]"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>رابط لقاء Google Meet *</span>
                  </label>
                  <input
                    id="meetUrl"
                    type="text"
                    required
                    dir="ltr"
                    value={meetUrl}
                    onChange={(e) => setMeetUrl(e.target.value)}
                    placeholder="https://meet.google.com/xxx-yyyy-zzz"
                    className="w-full rounded-xl border border-[#10B981]/45 bg-[#1B0D38]/85 px-4 py-3 text-left text-sm text-white placeholder-[#9B8CC4]/60 outline-none focus:border-[#34D399]"
                  />
                </div>

                {/* Confirmed Date & Time */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="meetDate"
                      className="mb-1.5 block text-xs font-semibold text-[#D8CEF2]"
                    >
                      اليوم / التاريخ المؤكّد *
                    </label>
                    <input
                      id="meetDate"
                      type="text"
                      required
                      value={meetDate}
                      onChange={(e) => setMeetDate(e.target.value)}
                      placeholder="مثال: الثلاثاء 29 ديسمبر"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#1B0D38]/75 px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="meetTime"
                      className="mb-1.5 block text-xs font-semibold text-[#D8CEF2]"
                    >
                      الساعة المؤكّدة *
                    </label>
                    <input
                      id="meetTime"
                      type="text"
                      required
                      value={meetTime}
                      onChange={(e) => setMeetTime(e.target.value)}
                      placeholder="مثال: 8:30 مساءً"
                      className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#1B0D38]/75 px-4 py-3 text-sm text-white outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="timezone"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#D8CEF2]"
                  >
                    <CalendarClock className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>المنطقة الزمنية (اختياري)</span>
                  </label>
                  <input
                    id="timezone"
                    type="text"
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#1B0D38]/75 px-4 py-2.5 text-sm text-white outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Personal Note / Details */}
                <div>
                  <label
                    htmlFor="personalNote"
                    className="mb-1.5 block text-xs font-semibold text-[#D8CEF2]"
                  >
                    رسالة أو تفاصيل إضافية للمؤثر (اختياري)
                  </label>
                  <textarea
                    id="personalNote"
                    rows={3}
                    value={personalNote}
                    onChange={(e) => setPersonalNote(e.target.value)}
                    placeholder="مثال: سعدت جداً بمتابعة محتواك الرائع، وبانتظار لقائنا التعريفي لمناقشة كافة تفاصيل البرنامج..."
                    className="w-full rounded-xl border border-[#D4AF37]/25 bg-[#1B0D38]/75 px-4 py-3 text-sm text-white placeholder-[#9B8CC4]/60 outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-l from-[#D4AF37] via-[#F5E09B] to-[#B88B28] px-6 py-4 text-sm font-extrabold text-[#120826] shadow-[0_14px_34px_rgba(212,175,55,0.32)] transition-all hover:brightness-105 disabled:opacity-70 sm:text-base"
                >
                  {sending ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>جاري إرسال البطاقة الفخمة...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>إرسال بطاقة دعوة Google Meet الفخمة الآن</span>
                    </>
                  )}
                </button>

                {errorMsg && (
                  <div className="flex items-start gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-xs text-rose-100">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {sentTo && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#10B981]/50 bg-[#10B981]/15 px-4 py-3 text-xs text-[#E4DCF7]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                    <span>
                      تم إرسال بطاقة دعوة Google Meet الفخمة بنجاح إلى{' '}
                      <strong dir="ltr" className="text-[#F5E09B]">
                        {sentTo}
                      </strong>{' '}
                      (مع نسخة محفوظة تلقائياً في بريد {OWNER_EMAIL})!
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Live VIP Card Preview Column */}
          <div className="lg:col-span-5">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold text-[#F5E09B]">
              <Eye className="h-4 w-4 text-[#34D399]" />
              <span>معاينة حيّة لشكل البطاقة الفخمة التي ستصل للمؤثر</span>
            </div>

            <div
              dir={isPreviewAr ? 'rtl' : 'ltr'}
              className={`overflow-hidden rounded-[22px] border border-[#594420] bg-[#120826] shadow-[0_24px_60px_rgba(0,0,0,0.6)] ${
                isPreviewAr ? 'text-right' : 'text-left'
              }`}
            >
              <div className="h-1.5 bg-gradient-to-r from-[#10B981] via-[#F5E09B] to-[#10B981]" />
              <div className="border-b border-[#331E5C] bg-[#1C0D3A] p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full border border-[#D4AF37] bg-[#281450] px-3 py-1 text-[10px] font-bold text-[#F5E09B]">
                      {isPreviewAr
                        ? '✦ دعوة لقاء خاص — Google Meet'
                        : isPreviewTr
                          ? '✦ ÖZEL VIP DAVET — GOOGLE MEET'
                          : '✦ PRIVATE VIP INVITATION — GOOGLE MEET'}
                    </span>
                    <h2 className="mt-3 text-xl font-extrabold text-white">
                      {isPreviewAr
                        ? `أهلاً بك ${creatorName.trim() || '[اسم المؤثر]'}`
                        : isPreviewTr
                          ? `Hoş Geldiniz ${creatorName.trim() || '[İçerik Üreticisi]'}`
                          : `Welcome, ${creatorName.trim() || '[Creator Name]'}`}
                    </h2>
                  </div>
                  <img
                    src="/logo.jpg"
                    alt={OWNER_NAME_AR}
                    className="h-12 w-12 shrink-0 rounded-full border-2 border-[#D4AF37] object-cover"
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#D8CEF2]">
                  {isPreviewAr
                    ? 'يسعدني تأكيد موعد لقائنا التعريفي الخاص عبر Google Meet لشرح كامل تفاصيل برنامج دعم المؤثرين من DXN (SMIP).'
                    : isPreviewTr
                      ? 'DXN Sosyal Medya Fenomen Programı (SMIP) hakkında tüm detayları paylaşacağımız özel Google Meet görüşmemizi onaylamaktan mutluluk duyuyorum.'
                      : 'I am pleased to confirm our private 1-on-1 Google Meet briefing for the DXN Social Media Influencer Program (SMIP).'}
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="rounded-2xl border border-[#D4AF37] bg-[#231147] p-4">
                  <p className="text-[11px] font-bold text-[#34D399]">
                    {isPreviewAr
                      ? 'تفاصيل الموعد المؤكّد'
                      : isPreviewTr
                        ? 'Onaylanan Görüşme Detayları'
                        : 'Confirmed Session Details'}
                  </p>
                  <p className="mt-1 text-base font-extrabold text-[#F5E09B]">
                    {meetDate.trim() || (isPreviewAr ? 'اليوم / التاريخ' : 'Confirmed Date')} •{' '}
                    {meetTime.trim() || (isPreviewAr ? 'الساعة' : 'Time')}
                  </p>
                  {timezone.trim() && (
                    <p className="mt-1 text-[11px] text-[#D8CEF2]">{timezone.trim()}</p>
                  )}
                  <div className="mt-4 text-center">
                    <span className="inline-block rounded-full bg-gradient-to-l from-[#D4AF37] to-[#F5E09B] px-5 py-2 text-xs font-extrabold text-[#120826]">
                      {isPreviewAr
                        ? 'الدخول إلى لقاء Google Meet الآن ✦'
                        : isPreviewTr
                          ? 'Google Meet Görüşmesine Katıl ✦'
                          : 'Join Google Meet Session Now ✦'}
                    </span>
                  </div>
                </div>

                {personalNote.trim() && (
                  <div
                    className={`rounded-xl border-[#D4AF37] bg-[#1B0D38] p-3.5 ${
                      isPreviewAr ? 'border-r-[3px]' : 'border-l-[3px]'
                    }`}
                  >
                    <p className="text-[11px] font-bold text-[#F5E09B]">
                      {isPreviewAr
                        ? 'رسالة شخصية من المدربة خديجة إبراهيم'
                        : isPreviewTr
                          ? 'Eğitmen Khadeja Ibrahim’den Kişisel Not'
                          : 'Personal Note from Coach Khadeja Ibrahim'}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[#F4F0FC]">
                      {personalNote.trim()}
                    </p>
                  </div>
                )}

                <div className="rounded-xl border border-[#331E5C] bg-[#190C33] p-3.5 text-[11px] leading-relaxed text-[#D8CEF2]">
                  <p className="mb-1.5 font-bold text-[#F5E09B]">
                    {isPreviewAr
                      ? 'محاور لقائنا التعريفي:'
                      : isPreviewTr
                        ? 'Görüşme Konularımız:'
                        : 'Session Agenda:'}
                  </p>
                  <p>
                    {isPreviewAr
                      ? '• شرح منظومة DXN SMIP ومتجرك الشخصي الجاهز.'
                      : isPreviewTr
                        ? '• DXN SMIP sistemi ve hazır kişisel mağazanız.'
                        : '• Full walkthrough of DXN SMIP & your turnkey storefront.'}
                  </p>
                  <p>
                    {isPreviewAr
                      ? '• توضيح الربح بالتجزئة وعمولات الشبكة حتى 37%.'
                      : isPreviewTr
                        ? '• Perakende kârı ve %37’ye varan ağ komisyonları.'
                        : '• Retail margins & network commissions up to 37%.'}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#2B184D] bg-[#0D051C] px-5 py-3.5 text-[11px] text-[#9B8CC4]">
                {isPreviewAr
                  ? 'بانتظار لقائك بكل ترحيب — المدربة خديجة إبراهيم (smip.khadija-ibrahim.com)'
                  : 'Looking forward to meeting you — Coach Khadeja Ibrahim (smip.khadija-ibrahim.com)'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
