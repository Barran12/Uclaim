import React from 'react';
import {Search} from 'lucide-react';
import {CampusReport, ScreenId, UserAccount} from '../types';
import {StatusTag, WarmCard} from '../components/UiPrimitives';

interface HomeScreenProps {
  reports: CampusReport[];
  user: UserAccount;
  onStartReport: (kind: 'HILANG' | 'TEMUAN') => void;
  onOpenSearch: (initialQuery: string) => void;
  onSelectReport: (reportId: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function HomeScreen({
  reports,
  onStartReport,
  onOpenSearch,
  onSelectReport,
}: HomeScreenProps) {
  const [quickQuery, setQuickQuery] = React.useState('');

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearch(quickQuery);
  };

  const recentReports = reports.slice(0, 4);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <h1 className="text-[28px] sm:text-[32px] font-extrabold leading-[1.15] tracking-tight text-[#111317] text-balance">
          Barang hilang? Ketemu lebih cepat.
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Satu tempat untuk melaporkan, menemukan, dan mengembalikan barang di kampus.
        </p>
      </div>

      {/* Hero Action Card matching Figma Screen 01 */}
      <section className="rounded-[24px] bg-[#0F1115] text-white p-5 shadow-md">
        <div className="flex items-start gap-3 mb-2">
          <span
            aria-hidden="true"
            className="w-1 h-11 rounded-full bg-[#F6B817] shrink-0 mt-0.5"
          />
          <div>
            <h2 className="text-lg font-bold leading-snug">
              Bantu barang kembali ke pemiliknya.
            </h2>
            <p className="text-xs text-[#A5A9B5] mt-1 leading-relaxed">
              Laporkan barang hilang atau temuan dalam beberapa langkah.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={() => onStartReport('HILANG')}
            className="w-full min-h-[46px] rounded-2xl bg-[#F6B817] hover:bg-[#e5aa12] active:scale-[0.99] text-[#111317] font-semibold text-sm transition-all cursor-pointer"
          >
            Saya kehilangan barang
          </button>
          <button
            type="button"
            onClick={() => onStartReport('TEMUAN')}
            className="w-full min-h-[46px] rounded-2xl bg-white hover:bg-[#F3F4F6] active:scale-[0.99] text-[#111317] font-semibold text-sm transition-all cursor-pointer"
          >
            Saya menemukan barang
          </button>
        </div>
      </section>

      {/* Typable Search Input matching Figma Screen 01 */}
      <form onSubmit={handleQuickSearchSubmit}>
        <div className="flex items-center gap-2.5 bg-white rounded-2xl border border-[#ECE8DC] px-4 py-3 shadow-[0_2px_10px_rgba(17,19,23,0.03)] focus-within:border-[#F6B817] focus-within:ring-2 focus-within:ring-[#F6B817]/25 transition-all">
          <Search className="w-4 h-4 text-[#7D818C] shrink-0" />
          <input
            type="text"
            value={quickQuery}
            onChange={(e) => setQuickQuery(e.target.value)}
            placeholder="Cari nama barang, kategori, atau lokasi"
            className="w-full bg-transparent text-sm text-[#111317] placeholder:text-[#8E929E] focus:outline-none"
          />
          {quickQuery.trim() && (
            <button
              type="submit"
              className="px-3 py-1 rounded-xl bg-[#F6B817] text-[#111317] text-xs font-bold shrink-0 cursor-pointer"
            >
              Cari
            </button>
          )}
        </div>
      </form>

      {/* Latest Campus Reports */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-[#111317]">
          Laporan terbaru di kampus
        </h2>

        <div className="space-y-3">
          {recentReports.map((report) => (
            <WarmCard
              key={report.id}
              onClick={() => onSelectReport(report.id)}
              className="p-4"
            >
              <div className="space-y-2.5">
                <div>
                  <h3 className="text-base font-bold text-[#111317]">
                    {report.title}
                  </h3>
                  <p className="text-xs text-[#6A6E79] mt-0.5 tabular-nums">
                    {report.location} · {report.timeLabel}
                  </p>
                </div>
                <StatusTag
                  label={report.kind}
                  tone={report.kind === 'TEMUAN' ? 'green' : 'amber'}
                  fullWidth
                />
              </div>
            </WarmCard>
          ))}
        </div>
      </section>
    </div>
  );
}
