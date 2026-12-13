import React from 'react';
import {CAMPUS_CATEGORIES, CAMPUS_LOCATIONS} from '../data/seed';
import {
  AmberButton,
  ItemPhotoBox,
  SecondaryButton,
  WarmCard,
} from '../components/UiPrimitives';
import {CampusReport} from '../types';

interface SearchScreenProps {
  reports: CampusReport[];
  query: string;
  onQueryChange: (q: string) => void;
  onSelectReport: (reportId: string) => void;
}

export function SearchScreen({
  reports,
  query,
  onQueryChange,
  onSelectReport,
}: SearchScreenProps) {
  const [category, setCategory] = React.useState<string>('Semua kategori');
  const [locationFilter, setLocationFilter] = React.useState<string>('Semua lokasi');
  const [timeRange, setTimeRange] = React.useState<'all' | 'today' | '7d' | '30d'>('all');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return reports.filter((item) => {
      if (q) {
        const haystack =
          `${item.title} ${item.category} ${item.location} ${item.building} ${item.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (category !== 'Semua kategori' && item.category !== category) {
        return false;
      }
      if (
        locationFilter !== 'Semua lokasi' &&
        !item.location.toLowerCase().includes(locationFilter.toLowerCase()) &&
        !item.building.toLowerCase().includes(locationFilter.toLowerCase())
      ) {
        return false;
      }
      if (timeRange === 'today' && item.daysAgo > 0) return false;
      if (timeRange === '7d' && item.daysAgo > 7) return false;
      if (timeRange === '30d' && item.daysAgo > 30) return false;
      return true;
    });
  }, [reports, query, category, locationFilter, timeRange]);

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Cari barang di kampus
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Telusuri laporan kehilangan dan temuan berdasarkan kata kunci atau kategori.
        </p>
      </div>

      <div className="space-y-2.5">
        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-3.5 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            KATA KUNCI
          </label>
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Contoh: tumbler, dompet, kartu mahasiswa"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-3.5 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            KATEGORI
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full text-sm text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1"
          >
            {CAMPUS_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-3.5 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            LOKASI
          </label>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full text-sm text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1"
          >
            {CAMPUS_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-3.5 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            RENTANG WAKTU
          </label>
          <select
            value={timeRange}
            onChange={(e) =>
              setTimeRange(e.target.value as 'all' | 'today' | '7d' | '30d')
            }
            className="w-full text-sm text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1"
          >
            <option value="all">Semua waktu · Hari ini · 7 hari · 30 hari</option>
            <option value="today">Hari ini</option>
            <option value="7d">7 hari terakhir</option>
            <option value="30d">30 hari terakhir</option>
          </select>
        </div>
      </div>

      <div className="pt-1">
        <p className="text-xs font-bold text-[#111317] mb-2.5 tabular-nums">
          Hasil pencarian · {filtered.length} laporan
        </p>

        {filtered.length === 0 ? (
          <WarmCard className="p-5 text-center space-y-2">
            <p className="text-sm font-semibold text-[#111317]">
              Tidak ada laporan yang cocok dengan filter ini.
            </p>
            <button
              type="button"
              onClick={() => {
                onQueryChange('');
                setCategory('Semua kategori');
                setLocationFilter('Semua lokasi');
                setTimeRange('all');
              }}
              className="text-xs font-bold text-[#664A03] underline cursor-pointer"
            >
              Reset filter pencarian
            </button>
          </WarmCard>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((item) => (
              <WarmCard
                key={item.id}
                onClick={() => onSelectReport(item.id)}
                className="p-4"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
                  {item.category} · {item.building}
                </p>
                <p className="text-sm font-semibold text-[#111317] mt-1">
                  {item.title} · {item.kind === 'TEMUAN' ? 'ditemukan' : 'dilaporkan'}{' '}
                  {item.timeLabel.toLowerCase()}
                </p>
              </WarmCard>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ReportDetailScreenProps {
  report: CampusReport;
  onClaimOwnership: (reportId: string) => void;
  onEditOwnReport: (reportId: string) => void;
}

export function ReportDetailScreen({
  report,
  onClaimOwnership,
  onEditOwnReport,
}: ReportDetailScreenProps) {
  const isFound = report.kind === 'TEMUAN';

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Detail laporan
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Periksa ciri barang dan informasi lokasi sebelum mengajukan klaim.
        </p>
      </div>

      <ItemPhotoBox
        photoDataUrl={report.photoDataUrl}
        category={report.category}
        title={report.title}
      />

      <div className="space-y-2.5">
        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            NAMA BARANG
          </p>
          <p className="text-sm font-semibold text-[#111317] mt-1">{report.title}</p>
        </WarmCard>

        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            KATEGORI
          </p>
          <p className="text-sm font-semibold text-[#111317] mt-1">
            {report.category} · {report.kind}
          </p>
        </WarmCard>

        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            CIRI-CIRI KHUSUS
          </p>
          <p className="text-sm text-[#111317] mt-1 leading-relaxed">
            {report.description}
          </p>
        </WarmCard>

        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            {isFound ? 'LOKASI DITEMUKAN' : 'LOKASI KEHILANGAN'}
          </p>
          <p className="text-sm text-[#111317] mt-1">
            {report.location} · {report.building}
          </p>
        </WarmCard>

        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            {isFound ? 'WAKTU DITEMUKAN' : 'WAKTU KEHILANGAN'}
          </p>
          <p className="text-sm text-[#111317] mt-1 tabular-nums">
            {report.timeLabel}
          </p>
        </WarmCard>

        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            PELAPOR
          </p>
          <p className="text-sm text-[#111317] mt-1">
            Identitas disamarkan demi privasi
          </p>
        </WarmCard>
      </div>

      <div className="space-y-2.5 pt-1">
        <AmberButton onClick={() => onClaimOwnership(report.id)}>
          Ajukan klaim / Saya pemilik
        </AmberButton>
        {report.isMine && (
          <SecondaryButton onClick={() => onEditOwnReport(report.id)}>
            Kelola laporan ini
          </SecondaryButton>
        )}
      </div>
    </div>
  );
}
