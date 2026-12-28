interface AssetFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetFetcher;
  RECIPIENT_EMAIL?: string;
  RESEND_API_KEY?: string;
  RESEND_FROM_EMAIL?: string;
}

interface ContactPayload {
  fullName?: string;
  applicantEmail?: string;
  country?: string;
  accountUrl?: string;
  niche?: string;
  followers?: string;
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
            <a href="mailto:${escapeHtml(data.applicantEmail)}?subject=${encodeURIComponent(
              isAr ? 'رابط وموعد لقائنا التعريفي عبر Google Meet — المدربة خديجة إبراهيم' : 'Your Google Meet Briefing Link — Coach Khadeja Ibrahim'
            )}" style="display:inline-block;padding:14px 28px;border-radius:999px;background:linear-gradient(135deg,#f5e09b,#d4af37);color:#120826;font-size:15px;font-weight:800;text-decoration:none;">
              ${isAr ? 'الرد على المؤثر وإرسال رابط Google Meet ✦' : isTr ? 'İçerik Üreticisine Yanıt Ver ✦' : 'Reply & Send Google Meet Link ✦'}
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
      const meetTime = (payload.meetTime || '').trim();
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
    return assetRes;
  },
};
