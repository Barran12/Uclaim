import React from 'react';
import {
  Briefcase,
  Cpu,
  CreditCard,
  CupSoda,
  FileText,
  Sparkles,
  Tag,
} from 'lucide-react';
import {ItemCategory} from '../types';

export function WarmCard({
  children,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`w-full text-left bg-white rounded-2xl border border-[#ECE8DC] shadow-[0_2px_10px_rgba(17,19,23,0.03)] hover:border-[#D9D1BA] transition-colors cursor-pointer ${className}`}
      >
        {children}
      </button>
    );
  }
  return (
    <div
      className={`bg-white rounded-2xl border border-[#ECE8DC] shadow-[0_2px_10px_rgba(17,19,23,0.03)] ${className}`}
    >
      {children}
    </div>
  );
}

export function AmberButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#F6B817] hover:bg-[#e5aa12] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-[#111317] font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${className}`}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  onClick,
  type = 'button',
  className = '',
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full min-h-[46px] px-5 py-3 rounded-2xl bg-white hover:bg-[#FAF6E8] active:scale-[0.99] border border-[#E7E1CF] text-[#111317] font-semibold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${className}`}
    >
      {children}
    </button>
  );
}

export function StatusTag({
  label,
  tone = 'amber',
  fullWidth = false,
}: {
  label: string;
  tone?: 'amber' | 'green' | 'neutral';
  fullWidth?: boolean;
}) {
  const toneClasses =
    tone === 'green'
      ? 'bg-[#E4F3E5] text-[#215937]'
      : tone === 'neutral'
      ? 'bg-[#EFECE1] text-[#454952]'
      : 'bg-[#FBF0D1] text-[#664A03]';

  return (
    <span
      className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wide uppercase ${toneClasses} ${
        fullWidth ? 'w-full' : ''
      }`}
    >
      {label}
    </span>
  );
}

export function FieldCard({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-[#ECE8DC] shadow-[0_2px_10px_rgba(17,19,23,0.03)] p-4 focus-within:border-[#F6B817] focus-within:ring-2 focus-within:ring-[#F6B817]/25 transition-all">
      <div className="flex items-center justify-between gap-2 mb-1.5">
        <label className="text-xs font-bold text-[#111317]">{label}</label>
        {required && (
          <span className="px-2.5 py-0.5 rounded-full bg-[#FBF0D1] text-[#664A03] text-[10px] font-bold tracking-wide uppercase">
            WAJIB
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

export function ItemPhotoBox({
  photoDataUrl,
  category,
  title,
}: {
  photoDataUrl?: string;
  category: ItemCategory;
  title: string;
}) {
  if (photoDataUrl) {
    return (
      <div className="w-full h-44 rounded-2xl overflow-hidden border border-[#E7E1CF] bg-[#F4F0E4]">
        <img
          src={photoDataUrl}
          alt={title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  const Icon =
    category === 'Dompet'
      ? CreditCard
      : category === 'Elektronik'
      ? Cpu
      : category === 'Botol Minum'
      ? CupSoda
      : category === 'Dokumen'
      ? FileText
      : category === 'Tas'
      ? Briefcase
      : category === 'Aksesori'
      ? Sparkles
      : Tag;

  return (
    <div className="w-full h-40 rounded-2xl bg-[#EFECE3] border border-[#E5E0D0] flex flex-col items-center justify-center gap-2 text-[#6B6F7A] px-4 text-center">
      <div className="w-12 h-12 rounded-2xl bg-white/80 flex items-center justify-center text-[#111317] shadow-xs">
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-[#555963]">
          AREA FOTO BARANG
        </p>
        <p className="text-[11px] text-[#7A7E89] mt-0.5">
          {category} · Foto belum dilampirkan pelapor
        </p>
      </div>
    </div>
  );
}
