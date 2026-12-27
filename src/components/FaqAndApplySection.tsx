import { useState, type FormEvent } from 'react';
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
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';
import { DxnOfficialLogo } from './DxnOfficialLogo';

const FAQ_ITEMS = [
  {
    q: 'هل الانضمام مجاني؟',
    a: 'نعم، العضوية والمتجر الإلكتروني مجانيان وفق آلية البرنامج. ويخضع تقديم الطلب لمراجعة الحسابات والموافقة عليها.',
  },
  {
    q: 'هل تشترط الأرباح تحقيق 100 PV شهريًا؟',
    a: 'لا يشترط الربح من البيع بالتجزئة عبر الرابط الشخصي تحقيق 100 PV شهريًا. أما عمولات ومكافآت الخطة التسويقية الاعتيادية فتشترط تحقيق التأهيل الشخصي الشهري البالغ 100 PV وفق شروط الخطة المعتمدة. وكونك مؤثرًا، يمكنك تحقيق التأهيل الشهري من مشتريات جمهورك المؤهلة عبر رابطك الشخصي، دون اشتراط شراء شخصي.',
  },
  {
    q: 'هل ألتزم بالإعلان أو الاستمرار؟',
    a: 'المشروع اختياري بالكامل؛ تبدأ بإرادتك وتستمر إذا ناسبك، ويمكنك التوقف دون إلزام بالنشر أو الاستمرار، ودون غرامات أو شروط جزائية عند التوقف عن ممارسة النشاط. تبقى عمولات ومكافآت الخطة التسويقية الاعتيادية خاضعة لشروط التأهيل المعتمدة.',
  },
  {
    q: 'هل يمكنني التسويق في جميع الدول؟',
    a: 'المتجر مرتبط حاليًا بسوق التسجيل وتوفر المنتجات وخيارات التوصيل فيه. التوسع عبر الحدود جزء من خطط التطوير.',
  },
  {
    q: 'هل أستطيع اختيار المنتجات؟',
    a: 'نعم، يمكن اختيار ما يصل إلى 12 منتجًا لإبرازها في واجهة المتجر واختيار ما يلائم محتواك وجمهورك.',
  },
  {
    q: 'كيف سيتم توزيع الأعضاء باستخدام الذكاء الاصطناعي؟',
    a: 'تعمل شركة DXN حاليًا على إطلاق نظام توزيع الأعضاء باستخدام الذكاء الاصطناعي. سيتم الإعلان عن آلية عمله وتفاصيله فور إطلاقه رسميًا. هذه الميزة قيد التطوير حاليًا ولا يوجد موعد إطلاق محدد.',
  },
  {
    q: 'هل يمكن للمؤثر التأهل للرحلات الدولية والوصول إلى رتبة السفير الملكي؟',
    a: 'نعم. يتمتع المؤثر بجميع الفرص والمزايا المتاحة لأعضاء DXN وفق شروط الخطة التسويقية المعتمدة، بما في ذلك بناء شبكة أعمال، والعمولات والمكافآت، والترقيات والرتب القيادية، والرحلات الدولية التحفيزية، وإمكانية الوصول إلى رتبة السفير الملكي Royal Ambassador عند استيفاء شروط التأهل.',
  },
  {
    q: 'هل يمكن للمؤثر الحصول على عينات مجانية من المنتجات؟',
    a: 'يمكن دراسة الطلبات لكل حالة على حدة. بالنسبة للمؤثرين ذوي الانتشار الواسع والتفاعل المرتفع الذين يخططون لزيارة مكاتب الشركة، يمكن التنسيق مسبقًا مع الإدارة للحصول على الموافقة اللازمة لتقديم عينات مناسبة.',
  },
  {
    q: 'كيف أحصل على التفاصيل المالية؟',
    a: 'بعد القبول المبدئي يتم إرسال تفاصيل الخطة، ونسب الأرباح والعمولات، وشروط الرتب والمكافآت والرحلات المعتمدة قبل بدء النشاط.',
  },
  {
    q: 'هل تقديم طلب اللقاء يعني أنني انضممت إلى البرنامج؟',
    a: 'لا. تقديم الطلب يعني رغبتك في لقاء تعريفي وشرح التفاصيل مع فريق المتابعة فقط. يمكنك اتخاذ قرار الانضمام لاحقًا بعد الاطلاع على التفاصيل.',
  },
];

const COUNTRIES = [
  'الإمارات العربية المتحدة',
  'المملكة العربية السعودية',
  'الكويت',
  'قطر',
  'البحرين',
  'سلطنة عُمان',
  'الأردن',
  'دولة أخرى',
];

const NICHES = [
  'لايف ستايل ويوميات',
  'تعليم وتوعية',
  'صحة وتغذية',
  'رياضة ولياقة',
  'عناية بالبشرة والجمال',
  'ريادة أعمال ومحتوى مهني',
  'أخرى',
];

const FOLLOWER_TIERS = ['أقل من 10K', '10K - 50K', '+50K'];

export function FaqAndApplySection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [accountUrl, setAccountUrl] = useState('');
  const [niche, setNiche] = useState(NICHES[0]);
  const [followersTier, setFollowersTier] = useState(FOLLOWER_TIERS[1]);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'المدربة خديجة إبراهيم | برنامج دعم المؤثرين DXN (SMIP)',
      text: 'حوّل تأثيرك الرقمي إلى مشروعك التجاري الخاص بصفر تكلفة وصفر أعباء لوجستية مع المدربة خديجة إبراهيم.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled share sheet or unsupported; fall back to copy
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      'السلام عليكم أستاذة خديجة إبراهيم،',
      'أرغب بالتقديم للانضمام إلى برنامج دعم المؤثرين من DXN (SMIP):',
      '',
      `• الاسم الكامل: ${fullName.trim()}`,
      `• الدولة: ${country}`,
      `• رابط الحساب الرئيسي: ${accountUrl.trim()}`,
      `• مجال المحتوى: ${niche}`,
      `• عدد المتابعين التقريبي: ${followersTier}`,
      '',
      'أتطلع لتوجيهك الكريم لبدء الرحلة.',
    ].join('\n');

    setSubmitted(true);
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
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
              الأسئلة الشائعة
            </span>
            <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl">
              كل ما تحتاج إلى معرفته <span className="text-gold-gradient">قبل البدء.</span>
            </h2>
          </motion.div>

          <div className="mt-10 space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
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
                    className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-right sm:px-6"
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
            {/* Right Side: Coach Khadeja Ibrahim Executive Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="glass-card-gold flex flex-col justify-between rounded-3xl p-7 sm:p-9 lg:col-span-5"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#120826]/70 px-3.5 py-1 text-xs font-bold text-[#F5E09B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  إشراف وتوجيه مباشر
                </div>

                {/* Official Co-Branded Identity: Coach Khadeja Ibrahim + Official DXN Logo */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/65 p-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative flex h-[84px] w-[84px] shrink-0 items-center justify-center">
                      <div className="conic-gold-halo absolute inset-0" aria-hidden="true" />
                      <div className="relative h-[78px] w-[78px] overflow-hidden rounded-full bg-[#120826] shadow-[0_0_28px_rgba(212,175,55,0.3)]">
                        <img
                          src={BRAND_CONFIG.logoPath}
                          alt={BRAND_CONFIG.ownerNameAr}
                          className="logo-blend h-full w-full scale-105 object-cover"
                        />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-black text-gold-gradient sm:text-2xl">
                        {BRAND_CONFIG.ownerNameAr}
                      </h3>
                      <p className="mt-0.5 text-xs font-semibold text-[#D8CEF2]/80">
                        Khadeja Ibrahim • ENTREPRENEURSHIP
                      </p>
                    </div>
                  </div>

                  {/* Official Crisp DXN Logo Badge */}
                  <div className="flex flex-col items-center gap-1">
                    <DxnOfficialLogo className="h-16 w-16" />
                    <span className="text-[10px] font-bold text-[#F5E09B]/85">
                      شريك برنامج SMIP
                    </span>
                  </div>
                </div>

                <blockquote className="mt-6 rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/70 p-5 text-base leading-relaxed font-medium text-[#EFE9FA]">
                  «أرافقك خطوة بخطوة لتحويل تأثيرك الرقمي إلى مشروع حقيقي ومستدام. قرارك في الوقت الذي يناسبك.. ابدأ رحلتك اليوم بخطوة بسيطة.»
                </blockquote>

                <ul className="mt-6 space-y-3 text-sm text-[#D8CEF2]/85">
                  {[
                    'جلسة توجيه أولية لتحديد المسار الأنسب لحسابك.',
                    'مرافقة عملية في أول 90 يوماً لتحقيق نتائج ملموسة.',
                    'تواصل مباشر وسريع عبر واتساب دون وسطاء.',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                <a
                  href={buildWhatsAppUrl(
                    'السلام عليكم أستاذة خديجة، أرغب بالتواصل المباشر للاستفسار عن برنامج مؤثرين DXN.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#10B981]/40 bg-[#10B981]/12 px-5 py-3.5 text-sm font-bold text-[#34D399] transition-all hover:bg-[#10B981] hover:text-[#071B15]"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>تواصل مباشر عبر واتساب</span>
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#D4AF37]/30 bg-white/5 px-5 py-3 text-xs font-bold text-[#F5E09B] transition-all hover:border-[#F5E09B] hover:bg-[#D4AF37]/15 sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#10B981]" />
                      <span className="text-[#34D399]">تم نسخ رابط الصفحة ✓</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      <span>شارك الفرصة مع صديق مؤثر</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Left Side: Smart WhatsApp Application Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="glass-card rounded-3xl p-7 sm:p-9 lg:col-span-7"
            >
              <h2 className="font-display text-2xl font-black text-white sm:text-3xl">
                قدّم طلب الانضمام <span className="text-gold-gradient">في دقيقة واحدة</span>
              </h2>
              <p className="mt-2 text-sm text-[#D8CEF2]/80">
                بمجرد الإرسال، سيتم تنسيق بياناتك تلقائياً وفتح محادثة واتساب مباشرة مع المدربة خديجة إبراهيم.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                      الاسم الكامل *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="مثال: سارة المنصوري"
                      className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/85 px-4 py-3 text-sm text-white placeholder-[#9B8CC4]/60 outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                    />
                  </div>

                  <div>
                    <label htmlFor="country" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                      الدولة *
                    </label>
                    <select
                      id="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c} className="bg-[#120826]">
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="accountUrl" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                    رابط الحساب الرئيسي (Instagram / TikTok / YouTube) *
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
                      مجال المحتوى *
                    </label>
                    <select
                      id="niche"
                      value={niche}
                      onChange={(e) => setNiche(e.target.value)}
                      className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                    >
                      {NICHES.map((n) => (
                        <option key={n} value={n} className="bg-[#120826]">
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="followersTier" className="mb-1.5 block text-xs font-bold text-[#EFE9FA]">
                      عدد المتابعين التقريبي *
                    </label>
                    <select
                      id="followersTier"
                      value={followersTier}
                      onChange={(e) => setFollowersTier(e.target.value)}
                      className="w-full rounded-xl border border-[#D8CEF2]/20 bg-[#120826]/95 px-4 py-3 text-sm text-white outline-none transition-all focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25"
                    >
                      {FOLLOWER_TIERS.map((tier) => (
                        <option key={tier} value={tier} className="bg-[#120826]">
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-[#D8CEF2]/70">
                  * تقديم الطلب هو لحجز لقاء تعريفي وشرح التفاصيل المالية المعتمدة فقط، ولا يُعد تسجيلاً ملزماً في العضوية (يُشترط بلوغ السن القانونية).
                </p>

                <button
                  type="submit"
                  className="btn-gold mt-2 flex w-full items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-extrabold cursor-pointer"
                >
                  <Send className="h-5 w-5" />
                  <span>إرسال الطلب عبر واتساب مباشرة</span>
                </button>

                {submitted && (
                  <p className="rounded-xl border border-[#10B981]/35 bg-[#10B981]/12 px-4 py-3 text-center text-xs font-bold text-[#34D399]">
                    تم تجهيز رسالتك وفتح واتساب بنجاح! في حال لم تفتح النافذة تلقائياً، اضغط على زر الإرسال مرة أخرى.
                  </p>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Executive Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0D051C]/90 pt-10 pb-20 sm:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-right lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_CONFIG.logoPath}
              alt={BRAND_CONFIG.ownerNameAr}
              className="h-10 w-10 rounded-full border border-[#D4AF37]/40 object-cover"
            />
            <div>
              <div className="font-display text-sm font-extrabold text-gold-gradient">
                {BRAND_CONFIG.ownerNameAr} • {BRAND_CONFIG.taglineEn}
              </div>
              <div className="text-xs text-[#D8CEF2]/65">
                مبادرة ريادة الأعمال لصنّاع المحتوى — برنامج دعم المؤثرين DXN (SMIP)
              </div>
            </div>
          </div>

          <p className="max-w-lg text-[11px] leading-relaxed text-[#D8CEF2]/60">
            بوابة تعريفية مستقلة لبرنامج SMIP بإشراف المدربة خديجة إبراهيم، وليست الموقع الرسمي لشركة DXN. الأرقام التقديرية للتوضيح فقط، والأرباح غير مضمونة وتعتمد النتائج على جهدك ووقتك وسوقك وتختلف من شخص لآخر.
          </p>
        </div>
      </footer>
    </>
  );
}
