export const BRAND_CONFIG = {
  ownerNameAr: 'المدربة خديجة إبراهيم',
  ownerNameEn: 'Khadeja Ibrahim',
  taglineEn: 'ENTREPRENEURSHIP',
  programNameAr: 'برنامج دعم المؤثرين من DXN (SMIP)',
  // رقم واتساب المدربة خديجة (بدون علامة +) — يمكن تعديله في أي وقت وإضافة رمز الدولة مثل 971
  whatsappNumber: '5010300070',
  logoPath: '/logo.jpg',
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = BRAND_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
