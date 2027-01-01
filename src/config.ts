export const BRAND_CONFIG = {
  ownerNameAr: 'المدربة خديجة إبراهيم',
  ownerNameEn: 'Coach Khadeja Ibrahim',
  ownerNameTr: 'Eğitmen Khadeja Ibrahim',
  taglineEn: 'ENTREPRENEURSHIP',
  programNameAr: 'برنامج دعم المؤثرين من DXN (SMIP)',
  whatsappNumber: '905010300070',
  email: 'ki@khadija-ibrahim.com',
  instantRegisterUrl: 'https://eworld.dxn2u.com/r/?c=820183225&l=ar',
  logoPath: '/logo.webp',
  /**
   * Private VIP Intro Video URL for /vip page.
   * Supports: YouTube URL, Vimeo URL, Google Drive share URL, or direct MP4/WebM path (e.g. '/videos/intro.mp4').
   */
  vipVideoUrl: '',
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
