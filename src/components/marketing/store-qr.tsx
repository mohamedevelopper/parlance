'use client';
// QR code for desktop visitors, pointing to a verified store link. Hidden on phones.
import { QRCodeSVG } from 'qrcode.react';

export function StoreQr({ value, label }: { value: string; label: string }) {
  return (
    <figure className="hidden items-center gap-3 rounded-2xl border border-border bg-white p-3 md:flex">
      <QRCodeSVG value={value} size={84} level="M" title={label} />
      <figcaption className="max-w-28 text-xs font-medium text-slate-600">{label}</figcaption>
    </figure>
  );
}
