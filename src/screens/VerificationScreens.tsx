import React from 'react';
import {Check} from 'lucide-react';
import {
  AmberButton,
  FieldCard,
  SecondaryButton,
  StatusTag,
  WarmCard,
} from '../components/UiPrimitives';
import {HANDOVER_POINTS} from '../data/seed';
import {
  CampusReport,
  HandoverPlan,
  ScreenId,
  VerificationAnswers,
} from '../types';

interface MatchResultsScreenProps {
  candidates: CampusReport[];
  selectedCandidateId: string;
  onSelectCandidate: (id: string) => void;
  onInspectTop: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export function MatchResultsScreen({
  candidates,
  selectedCandidateId,
  onSelectCandidate,
  onInspectTop,
  onNavigate,
}: MatchResultsScreenProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Kandidat yang cocok
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Kami menemukan laporan dengan kategori, lokasi, dan waktu yang berdekatan.
        </p>
      </div>

      <StatusTag
        label={`${candidates.length} KANDIDAT DITEMUKAN`}
        tone="amber"
      />

      <div className="space-y-3">
        {candidates.map((item, idx) => {
          const score = item.matchScore ?? Math.max(58, 92 - idx * 14);
          const selected = item.id === selectedCandidateId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCandidate(item.id)}
              className={`w-full text-left bg-white rounded-2xl p-4 border-2 transition-all cursor-pointer ${
                selected
                  ? 'border-[#F6B817] ring-2 ring-[#F6B817]/20'
                  : 'border-[#ECE8DC] hover:border-[#D7D0BC]'
              }`}
            >
              <div className="space-y-2.5">
                <div>
                  <h2 className="text-base font-bold text-[#111317]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#6A6E79] mt-0.5 tabular-nums">
                    {item.location} · {item.timeLabel} · Kategori {item.category.toLowerCase()}
                  </p>
                </div>
                <StatusTag
                  label={`KECOCOKAN ${score}%`}
                  tone="amber"
                  fullWidth
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="space-y-2.5">
        <AmberButton onClick={onInspectTop}>Periksa kandidat teratas</AmberButton>
        <SecondaryButton onClick={() => onNavigate('search')}>
          Lihat semua kandidat
        </SecondaryButton>
      </div>
    </div>
  );
}

interface VerificationScreenProps {
  targetReport: CampusReport;
  initialAnswers: VerificationAnswers;
  onSubmitVerification: (answers: VerificationAnswers) => void;
}

export function VerificationScreen({
  targetReport,
  initialAnswers,
  onSubmitVerification,
}: VerificationScreenProps) {
  const [q1, setQ1] = React.useState(initialAnswers.q1);
  const [q2, setQ2] = React.useState(initialAnswers.q2);
  const [q3, setQ3] = React.useState(initialAnswers.q3);
  const [note, setNote] = React.useState(initialAnswers.note);
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q1.trim() && !q2.trim() && !q3.trim()) {
      setError('Jawab minimal satu pertanyaan verifikasi kepemilikan.');
      return;
    }
    setError('');
    onSubmitVerification({
      q1: q1.trim(),
      q2: q2.trim(),
      q3: q3.trim(),
      note: note.trim(),
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Verifikasi kepemilikan
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Jawab pertanyaan dari penemu untuk{' '}
          <span className="font-semibold text-[#111317]">{targetReport.title}</span>.
          Detail jawaban tidak ditampilkan pada halaman publik.
        </p>
      </div>

      <StatusTag label="LANGKAH KEAMANAN" tone="amber" />

      <form onSubmit={handleSubmit} className="space-y-3">
        <FieldCard label="Pertanyaan 1" required>
          <p className="text-xs text-[#6A6E79] mb-1.5">
            Apa ciri khusus yang ada di bagian dalam barang?
          </p>
          <input
            type="text"
            value={q1}
            onChange={(e) => setQ1(e.target.value)}
            placeholder="Ketik jawabanmu di sini..."
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-[#FAF6E8]/70 border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817]"
          />
        </FieldCard>

        <FieldCard label="Pertanyaan 2">
          <p className="text-xs text-[#6A6E79] mb-1.5">
            Apa merek atau detail unik yang tidak terlihat pada foto?
          </p>
          <input
            type="text"
            value={q2}
            onChange={(e) => setQ2(e.target.value)}
            placeholder="Ketik merek, stiker, atau goresan khusus..."
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-[#FAF6E8]/70 border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817]"
          />
        </FieldCard>

        <FieldCard label="Pertanyaan 3">
          <p className="text-xs text-[#6A6E79] mb-1.5">
            Sebutkan satu benda / isi yang ada di dalamnya (jika relevan).
          </p>
          <input
            type="text"
            value={q3}
            onChange={(e) => setQ3(e.target.value)}
            placeholder="Contoh: kartu Flazz biru atau nota pembelian"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-[#FAF6E8]/70 border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817]"
          />
        </FieldCard>

        <FieldCard label="Catatan">
          <p className="text-xs text-[#6A6E79] mb-1.5">
            Jawaban akan ditinjau sebelum penemu menyetujui serah-terima.
          </p>
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Tambahkan catatan singkat jika perlu..."
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-[#FAF6E8]/70 border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817] resize-none"
          />
        </FieldCard>

        {error && (
          <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <AmberButton type="submit">Kirim jawaban verifikasi</AmberButton>
      </form>
    </div>
  );
}

interface MatchConfirmedScreenProps {
  report: CampusReport;
  onArrangeHandover: () => void;
}

export function MatchConfirmedScreen({
  report,
  onArrangeHandover,
}: MatchConfirmedScreenProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Kepemilikan terverifikasi!
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Klaim berhasil diverifikasi. Lanjutkan dengan mengatur serah-terima barang.
        </p>
      </div>

      <div className="rounded-2xl bg-[#FBF0D1] border border-[#F2DFAA] p-5 space-y-2.5">
        <div className="w-8 h-8 rounded-full bg-[#215937] text-white flex items-center justify-center">
          <Check className="w-5 h-5 stroke-[2.6]" />
        </div>
        <h2 className="text-base font-bold text-[#111317]">
          Kecocokan terkonfirmasi
        </h2>
        <p className="text-xs text-[#5C4A19] leading-relaxed">
          Penemu telah menyetujui hasil verifikasi. Atur titik temu yang aman.
        </p>
      </div>

      <WarmCard className="p-4">
        <p className="text-xs font-bold text-[#111317]">Barang</p>
        <p className="text-sm text-[#5C606B] mt-1 tabular-nums">
          {report.title} · Laporan #{report.code}
        </p>
      </WarmCard>

      <WarmCard className="p-4 space-y-2.5">
        <div>
          <p className="text-xs font-bold text-[#111317]">Status</p>
          <p className="text-sm text-[#5C606B] mt-0.5">
            Terverifikasi · Menunggu serah-terima
          </p>
        </div>
        <StatusTag label="AMAN" tone="amber" />
      </WarmCard>

      <AmberButton onClick={onArrangeHandover}>Atur serah-terima</AmberButton>
    </div>
  );
}

interface HandoverScreenProps {
  report: CampusReport;
  onConfirmSchedule: (plan: HandoverPlan) => void;
}

export function HandoverScreen({report, onConfirmSchedule}: HandoverScreenProps) {
  const [primaryPoint, setPrimaryPoint] = React.useState(
    report.handover?.primaryPoint ?? HANDOVER_POINTS[0]
  );
  const [alternatePoint, setAlternatePoint] = React.useState(
    report.handover?.alternatePoint ?? 'FEB Unpad · Care Center · Pos keamanan gedung'
  );
  const [schedule, setSchedule] = React.useState(
    report.handover?.schedule ?? 'Besok · 13.00 - 13.30 WIB'
  );
  const [note, setNote] = React.useState(report.handover?.note ?? '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmSchedule({
      primaryPoint: primaryPoint.trim() || HANDOVER_POINTS[0],
      alternatePoint: alternatePoint.trim(),
      schedule: schedule.trim() || 'Hari ini · 15.00 WIB',
      note: note.trim(),
    });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Atur serah-terima
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Pilih lokasi publik yang mudah dijangkau dan memiliki petugas kampus.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <FieldCard label="Titik serah-terima">
          <select
            value={primaryPoint}
            onChange={(e) => setPrimaryPoint(e.target.value)}
            className="w-full text-sm text-[#111317] bg-[#FAF6E8]/70 border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817]"
          >
            {HANDOVER_POINTS.map((point) => (
              <option key={point} value={point}>
                {point}
              </option>
            ))}
          </select>
        </FieldCard>

        <FieldCard label="Alternatif lokasi">
          <input
            type="text"
            value={alternatePoint}
            onChange={(e) => setAlternatePoint(e.target.value)}
            placeholder="FEB Unpad · Care Center · Pos keamanan gedung"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none py-1"
          />
        </FieldCard>

        <FieldCard label="Jadwal pertemuan" required>
          <input
            type="text"
            value={schedule}
            onChange={(e) => setSchedule(e.target.value)}
            placeholder="Pilih tanggal dan rentang waktu yang disepakati bersama"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-[#FAF6E8]/70 border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817] tabular-nums"
          />
        </FieldCard>

        <FieldCard label="Catatan untuk penerima">
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: saya menggunakan jaket biru dan menunggu di pos."
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none resize-none py-1"
          />
        </FieldCard>

        <AmberButton type="submit">Konfirmasi jadwal</AmberButton>
      </form>

      <p className="text-xs text-[#6A6E79] leading-relaxed">
        Jangan bagikan kode verifikasi kepada pihak lain sebelum bertemu.
      </p>
    </div>
  );
}
