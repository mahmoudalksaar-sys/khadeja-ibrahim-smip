interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  RECIPIENT_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
  ADMIN_INVITE_PASSCODE?: string;
}

interface InvitePayload {
  passcode?: string;
  creatorName?: string;
  creatorEmail?: string;
  meetUrl?: string;
  meetDate?: string;
  meetTime?: string;
  timezone?: string;
  personalNote?: string;
  lang?: 'ar' | 'en' | 'tr';
}

function timingSafeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const ab = enc.encode(a);
  const bb = enc.encode(b);
  if (ab.length !== bb.length) return false;
  let diff = 0;
  for (let i = 0; i < ab.length; i++) {
    diff |= ab[i] ^ bb[i];
  }
  return diff === 0;
}

interface ContactPayload {
  fullName?: string;
  applicantEmail?: string;
  country?: string;
  accountUrl?: string;
  niche?: string;
  followers?: string;
  meetDate?: string;
  meetHour?: string;
  meetTimezone?: string;
  meetTime?: string;
  lang?: 'ar' | 'en' | 'tr';
  website_hp?: string;
}

const WHATSAPP_URL = 'https://wa.me/905010300070';
const DXN_REGISTER_URL = 'https://eworld.dxn2u.com/r/?c=820183225&l=ar';
const LOGO_URL = 'https://smip.khadija-ibrahim.com/logo.jpg';

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getFontStack(isAr: boolean): string {
  return isAr
    ? "'Segoe UI', Tahoma, 'Helvetica Neue', Arial, sans-serif"
    : "'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
}

/**
 * Email #1: Luxury Royal-Purple & Metallic-Gold Admin Notification Card
 * sent to Coach Khadeja Ibrahim (ki@khadija-ibrahim.com)
 */
function buildAdminNotificationHtml(data: {
  fullName: string;
  applicantEmail: string;
  country: string;
  accountUrl: string;
  niche: string;
  followers: string;
  meetDate: string;
  meetHour: string;
  meetTimezone: string;
  meetTime: string;
  lang: 'ar' | 'en' | 'tr';
}): string {
  const isAr = data.lang === 'ar';
  const isTr = data.lang === 'tr';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = getFontStack(isAr);

  const safeAccountHref = /^https?:\/\//i.test(data.accountUrl)
    ? data.accountUrl
    : `https://${data.accountUrl}`;

  const fields: { label: string; value: string; isLtr?: boolean; href?: string }[] = isAr
    ? [
        { label: 'الاسم الكامل', value: data.fullName },
        { label: 'البريد الإلكتروني للمؤثر', value: data.applicantEmail, isLtr: true, href: `mailto:${data.applicantEmail}` },
        { label: 'الدولة', value: data.country },
        { label: 'رابط الحساب الرئيسي', value: data.accountUrl, isLtr: true, href: safeAccountHref },
        { label: 'مجال المحتوى', value: data.niche },
        { label: 'عدد المتابعين التقريبي', value: data.followers, isLtr: true },
      ]
    : isTr
      ? [
          { label: 'Ad Soyad', value: data.fullName },
          { label: 'İçerik Üreticisi E-postası', value: data.applicantEmail, isLtr: true, href: `mailto:${data.applicantEmail}` },
          { label: 'Ülke', value: data.country },
          { label: 'Ana Hesap Linki', value: data.accountUrl, isLtr: true, href: safeAccountHref },
          { label: 'İçerik Alanı', value: data.niche },
          { label: 'Tahmini Takipçi Sayısı', value: data.followers, isLtr: true },
        ]
      : [
          { label: 'Full Name', value: data.fullName },
          { label: 'Creator Email', value: data.applicantEmail, isLtr: true, href: `mailto:${data.applicantEmail}` },
          { label: 'Country', value: data.country },
          { label: 'Main Social Account', value: data.accountUrl, isLtr: true, href: safeAccountHref },
          { label: 'Content Niche', value: data.niche },
          { label: 'Approximate Followers', value: data.followers, isLtr: true },
        ];

  const fieldCardsHtml = fields
    .map((f) => {
      const valueInner = f.href
        ? `<a href="${escapeHtml(f.href)}" style="color:#34d399;text-decoration:none;font-weight:700;word-break:break-all;">${escapeHtml(f.value)}</a>`
        : escapeHtml(f.value);
      const valueBlock = f.isLtr
        ? `<span dir="ltr" style="display:inline-block;direction:ltr;unicode-bidi:embed;">${valueInner}</span>`
        : valueInner;

      return `
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 0 10px 0;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#1b0d38;border:1px solid #382266;border-radius:14px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:13px 18px;font-family:${fontStack};">
                  <div style="font-size:12px;line-height:1.4;color:#f5e09b;font-weight:700;margin:0 0 5px 0;">${escapeHtml(f.label)}</div>
                  <div style="font-size:15px;line-height:1.65;color:#f4f0fc;font-weight:600;margin:0;">${valueBlock}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
    })
    .join('');

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#0b0418;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#0b0418;padding:28px 14px;box-sizing:border-box;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#120826;border:1px solid #594420;border-radius:22px;overflow:hidden;">
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,#10b981,#d4af37,#f5e09b,#d4af37,#10b981);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:26px 26px 20px 26px;background-color:#1c0d3a;border-bottom:1px solid #331e5c;font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}">
              <tr>
                <td style="vertical-align:middle;">
                  <div style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#281450;border:1px solid #d4af37;color:#f5e09b;font-size:12px;font-weight:700;margin:0 0 12px 0;">
                    ${isAr ? 'المدربة خديجة إبراهيم • برنامج DXN SMIP' : 'COACH KHADEJA IBRAHIM • DXN SMIP'}
                  </div>
                  <h1 style="margin:0 0 8px 0;font-size:22px;line-height:1.45;color:#ffffff;font-weight:800;">
                    ${isAr ? 'طلب حجز لقاء تعريفي جديد عبر Google Meet' : isTr ? 'Yeni Google Meet Görüşme Talebi' : 'New Google Meet Briefing Request'}
                  </h1>
                  <p style="margin:0;font-size:14px;line-height:1.8;color:#d8cef2;">
                    ${
                      isAr
                        ? 'وصلتك بيانات مؤثر جديد عبر بوابتك الرسمية، وتم إرسال بطاقة استلام فخمة تلقائياً إلى بريده.'
                        : isTr
                          ? 'Resmi portalınız üzerinden yeni bir içerik üreticisi talebi ulaştı ve e-postasına otomatik onay kartı gönderildi.'
                          : 'A new creator submitted a Google Meet request via your portal. An automatic luxury confirmation card has been delivered to their inbox.'
                    }
                  </p>
                </td>
                <td width="72" align="center" style="vertical-align:top;padding:0 0 0 10px;">
                  <img src="${LOGO_URL}" alt="Khadeja Ibrahim" width="64" height="64" style="display:block;border-radius:999px;border:2px solid #d4af37;object-fit:cover;" />
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:20px 26px 8px 26px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#231147;border:1px solid #d4af37;border-radius:16px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:15px 20px;font-family:${fontStack};">
                  <div style="font-size:12px;color:#34d399;font-weight:700;margin:0 0 5px 0;">
                    ${isAr ? 'الفترة المفضلة للقاء Google Meet' : isTr ? 'Tercih Edilen Google Meet Zamanı' : 'Preferred Google Meet Time Slot'}
                  </div>
                  <div style="font-size:18px;color:#f5e09b;font-weight:800;margin:0;">
                    ${escapeHtml(data.meetTime)}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:10px 26px 12px 26px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:collapse;">
              ${fieldCardsHtml}
            </table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:10px 26px 26px 26px;text-align:center;font-family:${fontStack};">
            <a href="https://smip.khadija-ibrahim.com/invite?name=${encodeURIComponent(data.fullName)}&email=${encodeURIComponent(data.applicantEmail)}&date=${encodeURIComponent(data.meetDate)}&time=${encodeURIComponent(data.meetHour || data.meetTime)}&tz=${encodeURIComponent(data.meetTimezone)}&lang=${encodeURIComponent(data.lang)}" style="display:inline-block;padding:14px 28px;border-radius:999px;background:linear-gradient(135deg,#f5e09b,#d4af37);color:#120826;font-size:15px;font-weight:800;text-decoration:none;">
              ${isAr ? 'إرسال بطاقة دعوة Google Meet الفخمة للمؤثر ✦' : isTr ? 'VIP Google Meet Daveti Gönder ✦' : 'Send VIP Google Meet Invitation Card ✦'}
            </a>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:15px 26px;background-color:#0d051c;border-top:1px solid #2b184d;font-family:${fontStack};">
            <p style="margin:0;font-size:12px;color:#9b8cc4;">
              ${isAr ? 'بوابة المدربة خديجة إبراهيم الرسمية لبرنامج دعم المؤثرين (DXN SMIP) — smip.khadija-ibrahim.com' : 'Coach Khadeja Ibrahim Official DXN SMIP Portal — smip.khadija-ibrahim.com'}
            </p>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}

/**
 * Email #2: Luxury Instant Confirmation Card sent automatically to the Creator
 * Matches the full Royal-Purple & Metallic-Gold VIP Card design
 */
function buildCreatorAutoConfirmHtml(data: {
  fullName: string;
  country: string;
  accountUrl: string;
  niche: string;
  followers: string;
  meetTime: string;
  lang: 'ar' | 'en' | 'tr';
}): string {
  const isAr = data.lang === 'ar';
  const isTr = data.lang === 'tr';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = getFontStack(isAr);

  const safeAccountHref = /^https?:\/\//i.test(data.accountUrl)
    ? data.accountUrl
    : `https://${data.accountUrl}`;

  const summaryFields: { label: string; value: string; isLtr?: boolean; href?: string }[] = isAr
    ? [
        { label: 'الاسم الكامل', value: data.fullName },
        { label: 'الدولة', value: data.country || '—' },
        { label: 'رابط الحساب الرئيسي', value: data.accountUrl, isLtr: true, href: safeAccountHref },
        { label: 'مجال المحتوى', value: data.niche || '—' },
        { label: 'عدد المتابعين التقريبي', value: data.followers || '—', isLtr: true },
      ]
    : isTr
      ? [
          { label: 'Ad Soyad', value: data.fullName },
          { label: 'Ülke', value: data.country || '—' },
          { label: 'Ana Hesap Linki', value: data.accountUrl, isLtr: true, href: safeAccountHref },
          { label: 'İçerik Alanı', value: data.niche || '—' },
          { label: 'Tahmini Takipçi Sayısı', value: data.followers || '—', isLtr: true },
        ]
      : [
          { label: 'Full Name', value: data.fullName },
          { label: 'Country', value: data.country || '—' },
          { label: 'Main Social Account', value: data.accountUrl, isLtr: true, href: safeAccountHref },
          { label: 'Content Niche', value: data.niche || '—' },
          { label: 'Approximate Followers', value: data.followers || '—', isLtr: true },
        ];

  const summaryCardsHtml = summaryFields
    .map((f) => {
      const valueInner = f.href
        ? `<a href="${escapeHtml(f.href)}" style="color:#34d399;text-decoration:none;font-weight:700;word-break:break-all;">${escapeHtml(f.value)}</a>`
        : escapeHtml(f.value);
      const valueBlock = f.isLtr
        ? `<span dir="ltr" style="display:inline-block;direction:ltr;unicode-bidi:embed;">${valueInner}</span>`
        : valueInner;

      return `
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 0 10px 0;direction:${dir};text-align:${align};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#1b0d38;border:1px solid #382266;border-radius:14px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:12px 18px;font-family:${fontStack};">
                  <div style="font-size:12px;line-height:1.4;color:#f5e09b;font-weight:700;margin:0 0 4px 0;">${escapeHtml(f.label)}</div>
                  <div style="font-size:15px;line-height:1.6;color:#f4f0fc;font-weight:600;margin:0;">${valueBlock}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
    })
    .join('');

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#0b0418;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#0b0418;padding:28px 14px;box-sizing:border-box;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#120826;border:1px solid #594420;border-radius:22px;overflow:hidden;">
        <tr>
          <td style="height:4px;background:linear-gradient(90deg,#10b981,#d4af37,#f5e09b,#d4af37,#10b981);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:28px 26px 22px 26px;background-color:#1c0d3a;border-bottom:1px solid #331e5c;font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}">
              <tr>
                <td style="vertical-align:middle;">
                  <div style="display:inline-block;padding:5px 14px;border-radius:999px;background-color:#281450;border:1px solid #d4af37;color:#f5e09b;font-size:12px;font-weight:700;margin:0 0 12px 0;">
                    ${isAr ? 'المدربة خديجة إبراهيم • برنامج DXN SMIP' : 'COACH KHADEJA IBRAHIM • DXN SMIP'}
                  </div>
                  <h1 style="margin:0 0 10px 0;font-size:23px;line-height:1.45;color:#ffffff;font-weight:800;">
                    ${
                      isAr
                        ? `أهلاً بك ${escapeHtml(data.fullName)} — تم استلام طلبك بنجاح ✦`
                        : isTr
                          ? `Hoş Geldiniz ${escapeHtml(data.fullName)} — Talebiniz Alındı ✦`
                          : `Welcome, ${escapeHtml(data.fullName)} — Request Received ✦`
                    }
                  </h1>
                  <p style="margin:0;font-size:14px;line-height:1.9;color:#e4dcf7;">
                    ${
                      isAr
                        ? 'شكراً لتواصلك ورغبتك في التعرّف على برنامج دعم المؤثرين من DXN (SMIP) بإشراف المدربة خديجة إبراهيم. وصلتنا بياناتك بالكامل، وسنرسل لك قريباً رابط وموعد لقائنا التعريفي الخاص عبر Google Meet.'
                        : isTr
                          ? 'Eğitmen Khadeja Ibrahim rehberliğindeki DXN Sosyal Medya Fenomen Programına (SMIP) gösterdiğiniz ilgi için teşekkürler. Bilgileriniz ulaştı; en kısa sürede özel Google Meet bağlantınızı paylaşacağız.'
                          : 'Thank you for your interest in the DXN Social Media Influencer Program (SMIP) with Coach Khadeja Ibrahim. We received your details and will send your private Google Meet invitation link shortly.'
                    }
                  </p>
                </td>
                <td width="72" align="center" style="vertical-align:top;padding:0 0 0 10px;">
                  <img src="${LOGO_URL}" alt="Khadeja Ibrahim" width="64" height="64" style="display:block;border-radius:999px;border:2px solid #d4af37;object-fit:cover;" />
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:20px 26px 8px 26px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#231147;border:1px solid #d4af37;border-radius:16px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:15px 20px;font-family:${fontStack};">
                  <div style="font-size:12px;color:#34d399;font-weight:700;margin:0 0 5px 0;">
                    ${isAr ? 'الفترة المفضلة التي اخترتها للقاء Google Meet' : isTr ? 'Seçtiğiniz Google Meet Görüşme Zamanı' : 'Your Selected Google Meet Time Preference'}
                  </div>
                  <div style="font-size:18px;color:#f5e09b;font-weight:800;margin:0;">
                    ${escapeHtml(data.meetTime || (isAr ? 'سيتم التنسيق معك قريباً' : 'To be confirmed shortly'))}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:10px 26px 8px 26px;">
            <div style="font-size:13px;color:#d8cef2;font-weight:700;margin:0 0 10px 0;font-family:${fontStack};">
              ${isAr ? 'ملخص البيانات التي أرسلتها:' : isTr ? 'Gönderdiğiniz Bilgilerin Özeti:' : 'Summary of Your Submitted Details:'}
            </div>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:collapse;">
              ${summaryCardsHtml}
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:4px 26px 14px 26px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#190c33;border:1px solid #2e1d52;border-radius:14px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:14px 18px;font-family:${fontStack};">
                  <div style="font-size:12px;color:#f5e09b;font-weight:800;margin:0 0 6px 0;">
                    ${isAr ? 'الخطوة القادمة:' : isTr ? 'Sonraki Adım:' : 'What Happens Next:'}
                  </div>
                  <div style="font-size:13px;line-height:1.8;color:#d8cef2;margin:0;">
                    ${
                      isAr
                        ? '١. مراجعة حسابك خلال 24 ساعة • ٢. إرسال رابط وموعد لقاء Google Meet • ٣. شرح كامل التفاصيل وتحديد المسار الأنسب لك.'
                        : isTr
                          ? '1. Hesabınız 24 saat içinde incelenir • 2. Google Meet bağlantınız gönderilir • 3. Tüm detaylar paylaşılıp size en uygun yol belirlenir.'
                          : '1. Account review within 24 hours • 2. Private Google Meet invite sent • 3. Full walkthrough & tailored onboarding path.'
                    }
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td align="center" style="padding:8px 26px 26px 26px;text-align:center;font-family:${fontStack};">
            <a href="${WHATSAPP_URL}" style="display:inline-block;padding:13px 24px;margin:4px;border-radius:999px;background-color:#10b981;color:#051d15;font-size:14px;font-weight:800;text-decoration:none;">
              ${isAr ? 'تواصل سريع عبر واتساب مع المدربة خديجة' : isTr ? 'WhatsApp ile Hızlı İletişim' : 'Quick WhatsApp Chat'}
            </a>
            <a href="${DXN_REGISTER_URL}" style="display:inline-block;padding:13px 24px;margin:4px;border-radius:999px;background:linear-gradient(135deg,#f5e09b,#d4af37);color:#120826;font-size:14px;font-weight:800;text-decoration:none;">
              ${isAr ? 'رابط التسجيل الفوري في DXN ✦' : isTr ? 'DXN Anında Kayıt ✦' : 'Instant DXN Registration ✦'}
            </a>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:15px 26px;background-color:#0d051c;border-top:1px solid #2b184d;font-family:${fontStack};">
            <p style="margin:0;font-size:12px;color:#9b8cc4;">
              ${isAr ? 'مع أطيب التحيات، المدربة خديجة إبراهيم — بوابة DXN SMIP الرسمية (smip.khadija-ibrahim.com)' : 'Warm regards, Coach Khadeja Ibrahim — Official DXN SMIP Portal (smip.khadija-ibrahim.com)'}
            </p>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}

/**
 * Email #3: Luxury VIP Google Meet Invitation Card sent by Coach Khadeja Ibrahim via /invite
 */
function buildVipMeetInviteHtml(data: {
  creatorName: string;
  meetUrl: string;
  meetDate: string;
  meetTime: string;
  timezone: string;
  personalNote: string;
  lang: 'ar' | 'en' | 'tr';
}): string {
  const isAr = data.lang === 'ar';
  const isTr = data.lang === 'tr';
  const dir = isAr ? 'rtl' : 'ltr';
  const align = isAr ? 'right' : 'left';
  const fontStack = getFontStack(isAr);

  const safeMeetHref = /^https?:\/\//i.test(data.meetUrl)
    ? data.meetUrl
    : `https://${data.meetUrl}`;

  const noteBlockHtml = data.personalNote
    ? `
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 26px 16px 26px;direction:${dir};text-align:${align};font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#1b0d38;border-${isAr ? 'right' : 'left'}:3px solid #d4af37;border-radius:12px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:14px 18px;font-family:${fontStack};">
                  <div style="font-size:12px;color:#f5e09b;font-weight:700;margin:0 0 6px 0;">
                    ${isAr ? 'رسالة شخصية من المدربة خديجة إبراهيم' : isTr ? 'Eğitmen Khadeja Ibrahim’den Kişisel Not' : 'Personal Note from Coach Khadeja Ibrahim'}
                  </div>
                  <div style="font-size:15px;line-height:1.85;color:#f4f0fc;white-space:pre-line;margin:0;">
                    ${escapeHtml(data.personalNote)}
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>`
    : '';

  return `<!doctype html>
<html dir="${dir}" lang="${data.lang}">
  <head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>
  <body dir="${dir}" style="margin:0;padding:0;background-color:#0b0418;font-family:${fontStack};direction:${dir};text-align:${align};">
    <div dir="${dir}" style="width:100%;background-color:#0b0418;padding:28px 14px;box-sizing:border-box;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" align="center" style="max-width:600px;width:100%;margin:0 auto;border-collapse:separate;background-color:#120826;border:1px solid #594420;border-radius:22px;overflow:hidden;">
        <tr>
          <td style="height:5px;background:linear-gradient(90deg,#10b981,#d4af37,#f5e09b,#d4af37,#10b981);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:28px 26px 22px 26px;background-color:#1c0d3a;border-bottom:1px solid #331e5c;font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}">
              <tr>
                <td style="vertical-align:middle;">
                  <div style="display:inline-block;padding:6px 16px;border-radius:999px;background-color:#281450;border:1px solid #d4af37;color:#f5e09b;font-size:12px;font-weight:700;margin:0 0 14px 0;">
                    ${isAr ? '✦ دعوة لقاء خاص — Google Meet' : isTr ? '✦ ÖZEL VIP DAVET — GOOGLE MEET' : '✦ PRIVATE VIP INVITATION — GOOGLE MEET'}
                  </div>
                  <h1 style="margin:0 0 10px 0;font-size:24px;line-height:1.45;color:#ffffff;font-weight:800;">
                    ${isAr ? `أهلاً بك ${escapeHtml(data.creatorName)}` : isTr ? `Hoş Geldiniz ${escapeHtml(data.creatorName)}` : `Welcome, ${escapeHtml(data.creatorName)}`}
                  </h1>
                  <p style="margin:0;font-size:14px;line-height:1.9;color:#e4dcf7;">
                    ${
                      isAr
                        ? 'يسعدني تأكيد موعد لقائنا التعريفي الخاص عبر Google Meet لشرح كامل تفاصيل برنامج دعم المؤثرين من DXN (SMIP) والإجابة عن كافة استفساراتك بكل شفافية.'
                        : isTr
                          ? 'DXN Sosyal Medya Fenomen Programının (SMIP) tüm detaylarını paylaşacağımız ve sorularınızı yanıtlayacağımız özel Google Meet görüşmemizi onaylamaktan mutluluk duyuyorum.'
                          : 'I am pleased to confirm our private 1-on-1 Google Meet briefing to walk through every detail of the DXN Social Media Influencer Program (SMIP) and answer all your questions.'
                    }
                  </p>
                </td>
                <td width="72" align="center" style="vertical-align:top;padding:0 0 0 10px;">
                  <img src="${LOGO_URL}" alt="Khadeja Ibrahim" width="64" height="64" style="display:block;border-radius:999px;border:2px solid #d4af37;object-fit:cover;" />
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:22px 26px 18px 26px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#231147;border:1px solid #d4af37;border-radius:18px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:20px 22px;font-family:${fontStack};">
                  <div style="font-size:12px;color:#34d399;font-weight:700;margin:0 0 8px 0;">
                    ${isAr ? 'تفاصيل الموعد المؤكّد' : isTr ? 'Onaylanan Görüşme Detayları' : 'Confirmed Session Details'}
                  </div>
                  <div style="font-size:20px;line-height:1.6;color:#f5e09b;font-weight:800;margin:0 0 6px 0;">
                    ${escapeHtml(data.meetDate)} &nbsp;•&nbsp; ${escapeHtml(data.meetTime)}
                  </div>
                  ${
                    data.timezone
                      ? `<div style="font-size:13px;color:#d8cef2;margin:0 0 18px 0;">${escapeHtml(data.timezone)}</div>`
                      : '<div style="height:14px;"></div>'
                  }
                  <div align="center" style="text-align:center;margin:8px 0 14px 0;">
                    <a href="${escapeHtml(safeMeetHref)}" style="display:inline-block;padding:15px 34px;border-radius:999px;background:linear-gradient(135deg,#f5e09b,#d4af37);color:#120826;font-size:16px;font-weight:800;text-decoration:none;line-height:1.4;">
                      ${isAr ? 'الدخول إلى لقاء Google Meet الآن ✦' : isTr ? 'Google Meet Görüşmesine Katıl ✦' : 'Join Google Meet Session Now ✦'}
                    </a>
                  </div>
                  <div style="font-size:12px;color:#c7b9e6;text-align:center;line-height:1.7;">
                    ${isAr ? 'رابط اللقاء المباشر:' : isTr ? 'Doğrudan Görüşme Bağlantısı:' : 'Direct Meeting Link:'}<br />
                    <a href="${escapeHtml(safeMeetHref)}" dir="ltr" style="display:inline-block;direction:ltr;unicode-bidi:embed;color:#34d399;text-decoration:none;font-weight:700;word-break:break-all;margin-top:4px;">
                      ${escapeHtml(safeMeetHref)}
                    </a>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        ${noteBlockHtml}
        <tr>
          <td dir="${dir}" align="${align}" style="padding:0 26px 22px 26px;font-family:${fontStack};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${dir}" style="width:100%;border-collapse:separate;background-color:#190c33;border:1px solid #331e5c;border-radius:16px;">
              <tr>
                <td dir="${dir}" align="${align}" style="padding:18px 20px;font-family:${fontStack};">
                  <div style="font-size:13px;color:#f5e09b;font-weight:800;margin:0 0 10px 0;">
                    ${isAr ? 'محاور لقائنا التعريفي:' : isTr ? 'Görüşme Konularımız:' : 'What We Will Cover Together:'}
                  </div>
                  <p style="margin:0 0 8px 0;font-size:14px;line-height:1.85;color:#e4dcf7;">
                    ${isAr ? '• شرح تفصيلي لمنظومة برنامج دعم المؤثرين (SMIP) ومتجرك الشخصي الجاهز.' : isTr ? '• DXN SMIP sistemi ve hazır kişisel mağazanızın detaylı tanıtımı.' : '• Complete walkthrough of the DXN SMIP framework & your turnkey storefront.'}
                  </p>
                  <p style="margin:0 0 8px 0;font-size:14px;line-height:1.85;color:#e4dcf7;">
                    ${isAr ? '• توضيح مسارات الأرباح بالتجزئة وعمولات الشبكة حتى 37% بكل شفافية.' : isTr ? '• Perakende kârları ve %37’ye varan ağ komisyonlarının şeffaf açıklaması.' : '• Transparent breakdown of retail margins & network commissions up to 37%.'}
                  </p>
                  <p style="margin:0;font-size:14px;line-height:1.85;color:#e4dcf7;">
                    ${isAr ? '• آلية رفع حسابك للقبول الرسمي في البرنامج أو المسار الخاص بالتأهيل.' : isTr ? '• Programa resmi kabul veya özel eğitim süreci adımları.' : '• Next steps for official program acceptance or tailored creator onboarding.'}
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td dir="${dir}" align="${align}" style="padding:20px 26px;background-color:#0d051c;border-top:1px solid #2b184d;font-family:${fontStack};">
            <p style="margin:0 0 6px 0;font-size:15px;color:#f5e09b;font-weight:800;">
              ${isAr ? 'بانتظار لقائك بكل ترحيب — المدربة خديجة إبراهيم' : isTr ? 'Görüşmemizi sabırsızlıkla bekliyorum — Eğitmen Khadeja Ibrahim' : 'Looking forward to meeting you — Coach Khadeja Ibrahim'}
            </p>
            <p style="margin:0 0 14px 0;font-size:13px;line-height:1.8;color:#9b8cc4;">
              ${isAr ? 'مبادرة ريادة الأعمال وتوجيه المؤثرين • برنامج DXN SMIP' : isTr ? 'Girişimcilik & İçerik Üreticisi Mentorluğu • DXN SMIP' : 'Entrepreneurship & Creator Mentorship • DXN SMIP'}
            </p>
            <a href="${WHATSAPP_URL}" style="display:inline-block;padding:9px 18px;margin:0 0 6px 6px;border-radius:999px;background-color:#10b981;color:#051d15;font-size:12px;font-weight:800;text-decoration:none;">
              ${isAr ? 'للتنسيق أو تعديل الموعد عبر واتساب' : isTr ? 'WhatsApp ile İletişim' : 'Reschedule on WhatsApp'}
            </a>
            <a href="${DXN_REGISTER_URL}" style="display:inline-block;padding:9px 18px;margin:0 0 6px 0;border-radius:999px;background-color:#281450;border:1px solid #d4af37;color:#f5e09b;font-size:12px;font-weight:800;text-decoration:none;">
              ${isAr ? 'رابط التسجيل الفوري في DXN ✦' : isTr ? 'DXN Anında Kayıt ✦' : 'Instant DXN Registration ✦'}
            </a>
          </td>
        </tr>
      </table>
    </div>
  </body>
</html>`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, code: 'METHOD_NOT_ALLOWED' }, 405);
      }

      let payload: ContactPayload;
      try {
        payload = (await request.json()) as ContactPayload;
      } catch {
        return jsonResponse({ ok: false, code: 'INVALID_JSON' }, 400);
      }

      // Honeypot check
      if (payload.website_hp && payload.website_hp.trim().length > 0) {
        return jsonResponse({ ok: true });
      }

      const fullName = (payload.fullName || '').trim();
      const applicantEmail = (payload.applicantEmail || '').trim();
      const country = (payload.country || '').trim();
      const accountUrl = (payload.accountUrl || '').trim();
      const niche = (payload.niche || '').trim();
      const followers = (payload.followers || '').trim();
      const meetDate = (payload.meetDate || '').trim();
      const meetHour = (payload.meetHour || '').trim();
      const meetTimezone = (payload.meetTimezone || '').trim();
      const meetTime =
        (payload.meetTime || '').trim() ||
        [meetDate, meetHour, meetTimezone ? `(${meetTimezone})` : ''].filter(Boolean).join(' • ');
      const lang: 'ar' | 'en' | 'tr' =
        payload.lang === 'en' || payload.lang === 'tr' ? payload.lang : 'ar';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!fullName || !emailRegex.test(applicantEmail) || !accountUrl) {
        return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400);
      }

      const resendApiKey = env.RESEND_API_KEY?.trim();
      if (!resendApiKey) {
        return jsonResponse({ ok: false, code: 'NOT_CONFIGURED' }, 503);
      }

      const recipientEmail = env.RECIPIENT_EMAIL?.trim() || 'ki@khadija-ibrahim.com';
      const fromAddress =
        env.RESEND_FROM_EMAIL?.trim() || 'Khadeja Ibrahim | DXN SMIP <ki@khadija-ibrahim.com>';

      const subject =
        lang === 'ar'
          ? `طلب لقاء Google Meet جديد (SMIP) — ${fullName}`
          : lang === 'tr'
            ? `Yeni Google Meet Talebi (SMIP) — ${fullName}`
            : `New Google Meet Briefing Request (SMIP) — ${fullName}`;

      const adminHtml = buildAdminNotificationHtml({
        fullName,
        applicantEmail,
        country,
        accountUrl,
        niche,
        followers,
        meetDate,
        meetHour,
        meetTimezone,
        meetTime,
        lang,
      });

      const plainText = [
        `Name: ${fullName}`,
        `Email: ${applicantEmail}`,
        `Country: ${country}`,
        `Account: ${accountUrl}`,
        `Niche: ${niche}`,
        `Followers: ${followers}`,
        `Preferred Google Meet Time: ${meetTime}`,
      ].join('\n');

      const adminRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipientEmail],
          reply_to: applicantEmail,
          subject,
          html: adminHtml,
          text: plainText,
        }),
      });

      if (!adminRes.ok) {
        const errText = await adminRes.text();
        console.error(JSON.stringify({ event: 'resend_admin_error', status: adminRes.status, detail: errText }));
        return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
      }

      // Send automatic luxury confirmation card to the creator's inbox
      if (applicantEmail.toLowerCase() !== recipientEmail.toLowerCase()) {
        const confirmSubject =
          lang === 'ar'
            ? 'تم استلام طلب لقائك التعريفي — المدربة خديجة إبراهيم | DXN SMIP'
            : lang === 'tr'
              ? 'Görüşme Talebiniz Alındı — Eğitmen Khadeja Ibrahim | DXN SMIP'
              : 'Your Google Meet Request Was Received — Coach Khadeja Ibrahim | DXN SMIP';

        const confirmHtml = buildCreatorAutoConfirmHtml({
          fullName,
          country,
          accountUrl,
          niche,
          followers,
          meetTime,
          lang,
        });

        const confirmText =
          lang === 'ar'
            ? `أهلاً بك ${fullName}، تم استلام طلب لقائك التعريفي عبر Google Meet بنجاح من بوابة المدربة خديجة إبراهيم (DXN SMIP).\nالفترة المفضلة: ${meetTime}\nالحساب: ${accountUrl}\nالتواصل عبر واتساب: ${WHATSAPP_URL}`
            : `Welcome ${fullName}, your Google Meet briefing request for DXN SMIP with Coach Khadeja Ibrahim has been received.\nPreferred Time: ${meetTime}\nAccount: ${accountUrl}\nWhatsApp: ${WHATSAPP_URL}`;

        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromAddress,
            to: [applicantEmail],
            reply_to: recipientEmail,
            subject: confirmSubject,
            html: confirmHtml,
            text: confirmText,
          }),
        }).catch(() => {});
      }

      return jsonResponse({ ok: true, provider: 'resend' });
    }

    // 2. Private Passcode-Protected VIP Google Meet Invitation Endpoint
    if (url.pathname === '/api/send-invite') {
      if (request.method === 'OPTIONS') return new Response(null, { status: 204 });
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, code: 'METHOD_NOT_ALLOWED' }, 405);
      }

      const expectedPasscode = env.ADMIN_INVITE_PASSCODE?.trim();
      const resendApiKey = env.RESEND_API_KEY?.trim();
      if (!expectedPasscode || !resendApiKey) {
        return jsonResponse({ ok: false, code: 'NOT_CONFIGURED' }, 503);
      }

      let payload: InvitePayload;
      try {
        payload = (await request.json()) as InvitePayload;
      } catch {
        return jsonResponse({ ok: false, code: 'INVALID_JSON' }, 400);
      }

      const providedPasscode = (payload.passcode || '').trim();
      if (!timingSafeEqual(providedPasscode, expectedPasscode)) {
        return jsonResponse({ ok: false, code: 'UNAUTHORIZED' }, 401);
      }

      const creatorName = (payload.creatorName || '').trim();
      const creatorEmail = (payload.creatorEmail || '').trim();
      const meetUrl = (payload.meetUrl || '').trim();
      const meetDate = (payload.meetDate || '').trim();
      const meetTime = (payload.meetTime || '').trim();
      const timezone = (payload.timezone || '').trim();
      const personalNote = (payload.personalNote || '').trim();
      const lang: 'ar' | 'en' | 'tr' =
        payload.lang === 'en' || payload.lang === 'tr' ? payload.lang : 'ar';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!creatorName || !emailRegex.test(creatorEmail) || !meetUrl || !meetDate || !meetTime) {
        return jsonResponse({ ok: false, code: 'VALIDATION_ERROR' }, 400);
      }

      const recipientEmail = env.RECIPIENT_EMAIL?.trim() || 'ki@khadija-ibrahim.com';
      const fromAddress =
        env.RESEND_FROM_EMAIL?.trim() || 'Khadeja Ibrahim | DXN SMIP <ki@khadija-ibrahim.com>';

      const subject =
        lang === 'ar'
          ? 'دعوة لقاء خاص عبر Google Meet — المدربة خديجة إبراهيم | DXN SMIP'
          : lang === 'tr'
            ? 'Özel Google Meet VIP Daveti — Eğitmen Khadeja Ibrahim | DXN SMIP'
            : 'Private Google Meet VIP Invitation — Coach Khadeja Ibrahim | DXN SMIP';

      const html = buildVipMeetInviteHtml({
        creatorName,
        meetUrl,
        meetDate,
        meetTime,
        timezone,
        personalNote,
        lang,
      });

      const plainText =
        lang === 'ar'
          ? [
              `أهلاً بك ${creatorName}،`,
              'يسعدني تأكيد موعد لقائنا التعريفي الخاص عبر Google Meet لبرنامج دعم المؤثرين من DXN (SMIP):',
              `• الموعد: ${meetDate} — ${meetTime}${timezone ? ` (${timezone})` : ''}`,
              `• رابط Google Meet: ${meetUrl}`,
              ...(personalNote ? ['', personalNote] : []),
              '',
              'بانتظار لقائك بكل ترحيب،',
              'المدربة خديجة إبراهيم',
            ].join('\n')
          : [
              `Welcome ${creatorName},`,
              'Your private Google Meet briefing for the DXN Social Media Influencer Program (SMIP) is confirmed:',
              `• Schedule: ${meetDate} — ${meetTime}${timezone ? ` (${timezone})` : ''}`,
              `• Google Meet Link: ${meetUrl}`,
              ...(personalNote ? ['', personalNote] : []),
              '',
              'Looking forward to meeting you,',
              'Coach Khadeja Ibrahim',
            ].join('\n');

      const bodyObj: Record<string, unknown> = {
        from: fromAddress,
        to: [creatorEmail],
        reply_to: recipientEmail,
        subject,
        html,
        text: plainText,
      };
      if (creatorEmail.toLowerCase() !== recipientEmail.toLowerCase()) {
        bodyObj.bcc = [recipientEmail];
      }

      const sendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyObj),
      });

      if (!sendRes.ok) {
        const errText = await sendRes.text();
        console.error(
          JSON.stringify({ event: 'resend_invite_error', status: sendRes.status, detail: errText }),
        );
        return jsonResponse({ ok: false, code: 'DELIVERY_FAILED' }, 502);
      }

      const resData = (await sendRes.json()) as { id?: string };
      return jsonResponse({ ok: true, id: resData.id });
    }

    const assetRes = await env.ASSETS.fetch(request);
    const contentType = assetRes.headers.get('content-type') || '';
    if (contentType.includes('text/html')) {
      const headers = new Headers(assetRes.headers);
      headers.set('Cache-Control', 'no-cache, no-store, must-revalidate');
      return new Response(assetRes.body, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers,
      });
    }
    if (
      url.pathname.startsWith('/assets/') ||
      url.pathname.startsWith('/frames/') ||
      url.pathname.startsWith('/frames-mobile/') ||
      url.pathname.startsWith('/products/') ||
      url.pathname === '/logo.webp'
    ) {
      const headers = new Headers(assetRes.headers);
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
      return new Response(assetRes.body, {
        status: assetRes.status,
        statusText: assetRes.statusText,
        headers,
      });
    }
    return assetRes;
  },
};
