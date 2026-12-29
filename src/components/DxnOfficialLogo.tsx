interface DxnOfficialLogoProps {
  className?: string;
}

/**
 * Official DXN company logo rendered inside a luminous framed badge.
 */
export function DxnOfficialLogo({ className = 'h-16 w-16' }: DxnOfficialLogoProps) {
  return (
    <div
      className={`inline-flex items-center justify-center overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-white p-1.5 shadow-[0_8px_28px_rgba(212,175,55,0.22)] ${className}`}
    >
      <img
        src="/products/dxn-logo.webp"
        alt="شعار شركة DXN الأصلي"
        loading="lazy"
        decoding="async"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
