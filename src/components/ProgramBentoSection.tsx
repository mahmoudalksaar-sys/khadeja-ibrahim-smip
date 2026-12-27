import { motion } from 'framer-motion';
import {
  Gift,
  Globe,
  Headphones,
  HeartHandshake,
  MapPin,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

const MARKETS = ['الإمارات', 'السعودية', 'الكويت', 'قطر', 'البحرين', 'عُمان', 'الأردن'];

export function ProgramBentoSection() {
  return (
    <section id="program" className="relative z-10 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
            <Sparkles className="h-3.5 w-3.5" />
            مبادرة دعم المؤثرين من DXN (SMIP)
          </span>
          <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            كل ما تحتاجه لتنطلق بوضوح:{' '}
            <span className="text-gold-gradient whitespace-nowrap">ما لك</span> و{' '}
            <span className="text-lavender-gradient whitespace-nowrap">ما عليك</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1: Free Join */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card-gold flex flex-col justify-between rounded-3xl p-6 md:col-span-5"
          >
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5E09B]/25 to-[#D4AF37]/10 text-[#F5E09B] ring-1 ring-[#D4AF37]/35">
                <Gift className="h-6 w-6" />
              </div>
              <span className="mr-3 inline-block rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                ما لك
              </span>
              <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
                انضمام مجاني بالكامل
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CEF2]/85">
                لا توجد أي رسوم تسجيل ولا <strong className="text-[#F5E09B]">0 عمليات شراء شخصية مطلوبة</strong> للانضمام. تبدأ برأس مال صفري تماماً.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/70 px-4 py-3 text-xs font-bold text-[#F5E09B]">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <span>0$ رسوم تأسيس • 0 شراء إجباري</span>
            </div>
          </motion.div>

          {/* Card 2: Ready Link-in-Bio Website */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 md:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8CEF2]/15 text-[#D8CEF2] ring-1 ring-[#D8CEF2]/25">
                    <Globe className="h-6 w-6" />
                  </div>
                  <span className="mr-3 inline-block rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                    ما لك
                  </span>
                </div>
                <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-bold text-[#F5E09B]">
                  Zero Inventory
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
                موقعك الشخصي الجاهز (Link in Bio)
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CEF2]/85">
                تحصل على متجرك ورابطك الشخصي مجاناً فور القبول مع إمكانية{' '}
                <strong className="text-[#F5E09B]">اختيار حتى 12 منتجاً</strong> لإبرازها في واجهة متجرك بما يلائم محتواك. وتتولى <strong className="text-white">DXN</strong> المخزون، الشحن، التوصيل، والتسعير تلقائياً.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2.5 text-center text-xs font-bold">
              {['حتى 12 منتجاً بواجهتك', '0 مخزون وشحن', 'حرية تامة بلا شروط جزائية'].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-[#120826]/70 py-2.5 px-2 text-[#EFE9FA]"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Full Support + Coach Khadeja */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="glass-card rounded-3xl p-6 md:col-span-6"
          >
            <div className="flex items-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/30">
                <Headphones className="h-6 w-6" />
              </div>
              <span className="mr-3 inline-block rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                ما لك
              </span>
            </div>
            <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
              دعم متكامل وتوجيه مباشر
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D8CEF2]/85">
              {[
                'لوحة تحكم فورية لتتبع الزيارات والنقرات ومعدلات التحويل والمبيعات والأرباح.',
                'فرص التأهل للرحلات الدولية التحفيزية والرتب القيادية حتى رتبة السفير الملكي (Royal Ambassador).',
                'تدريب وتوجيه مباشر خطوة بخطوة مع المدربة خديجة إبراهيم.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5E09B]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 4: Values Required ("ما عليك") */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-3xl border-[#9B8CC4]/30 p-6 md:col-span-6"
          >
            <div className="flex items-center">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8CEF2]/15 text-[#F5E09B] ring-1 ring-[#D8CEF2]/25">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <span className="mr-3 inline-block rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#F5E09B]">
                ما عليك (القيم المطلوبة)
              </span>
            </div>
            <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
              الصدق، الشفافية، والمسؤولية
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D8CEF2]/85">
              {[
                'الصدق في التجربة: شارك ما تستخدمه وتؤمن به فعلاً.',
                'الشفافية: الإفصاح الواضح عن علاقتك بالبرنامج في منشوراتك.',
                'المسؤولية: الالتزام بدليل الممارسات المهنية المعتمد من DXN.',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D8CEF2]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 5: Markets & Special Pathway (Full Width) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="glass-card-gold rounded-3xl p-6 sm:p-8 md:col-span-12"
          >
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F5E09B]">
                  <MapPin className="h-4 w-4" />
                  <span>الأسواق المتاحة ومسارات القبول</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-black text-white sm:text-2xl">
                  البرنامج التجريبي الرسمي (SMIP) لنخبة المؤثرين (+50 ألف متابع)
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {MARKETS.map((country) => (
                    <span
                      key={country}
                      className="rounded-full border border-[#D4AF37]/30 bg-[#120826]/80 px-3.5 py-1 text-xs font-bold text-[#EFE9FA]"
                    >
                      {country}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/15 px-3.5 py-1 text-xs font-extrabold text-[#34D399]">
                    <Sparkles className="h-3 w-3" />
                    باقي الدول قريباً
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#10B981]/35 bg-[#10B981]/10 p-5 lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#10B981]">
                  <Sparkles className="h-4 w-4" />
                  <span>مسار خاص بإشراف المدربة خديجة إبراهيم</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE9FA]">
                  عدد متابعيك أقل من 50 ألفاً لكن تفاعلك قوي؟ يتوفر{' '}
                  <strong className="text-[#F5E09B]">
                    مسار خاص للانضمام والتأهيل لأصحاب الحسابات المتفاعلة
                  </strong>{' '}
                  بإشراف مباشر من المدربة خديجة إبراهيم.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
