import React from 'react';
import {Camera, X} from 'lucide-react';
import {
  AmberButton,
  FieldCard,
  SecondaryButton,
  StatusTag,
  WarmCard,
} from '../components/UiPrimitives';
import {
  CampusReport,
  ItemCategory,
  ReportKind,
  ReportProgressStatus,
  ScreenId,
  UserAccount,
} from '../types';
import {CAMPUS_LOCATIONS} from '../data/seed';

const CATEGORIES: ItemCategory[] = [
  'Dompet',
  'Elektronik',
  'Aksesori',
  'Dokumen',
  'Botol Minum',
  'Tas',
];

interface ReportTypeScreenProps {
  selectedKind: ReportKind;
  onSelectKind: (kind: ReportKind) => void;
  onContinue: () => void;
}

export function ReportTypeScreen({
  selectedKind,
  onSelectKind,
  onContinue,
}: ReportTypeScreenProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317] text-balance">
          Apa yang ingin kamu laporkan?
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Pilih jenis laporan. Sistem akan mencarikan kecocokan secara otomatis.
        </p>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={() => onSelectKind('HILANG')}
          className={`w-full text-left bg-white rounded-2xl p-4 border-2 transition-all cursor-pointer ${
            selectedKind === 'HILANG'
              ? 'border-[#F6B817] ring-2 ring-[#F6B817]/20'
              : 'border-[#ECE8DC] hover:border-[#D7D0BC]'
          }`}
        >
          <div className="space-y-2.5">
            <div>
              <h2 className="text-base font-bold text-[#111317]">
                Saya kehilangan barang
              </h2>
              <p className="text-xs text-[#6A6E79] mt-0.5">
                Barang milikmu hilang dan ingin ditemukan kembali.
              </p>
            </div>
            <StatusTag label="LAPOR KEHILANGAN" tone="amber" fullWidth />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectKind('TEMUAN')}
          className={`w-full text-left bg-white rounded-2xl p-4 border-2 transition-all cursor-pointer ${
            selectedKind === 'TEMUAN'
              ? 'border-[#F6B817] ring-2 ring-[#F6B817]/20'
              : 'border-[#ECE8DC] hover:border-[#D7D0BC]'
          }`}
        >
          <div className="space-y-2.5">
            <div>
              <h2 className="text-base font-bold text-[#111317]">
                Saya menemukan barang
              </h2>
              <p className="text-xs text-[#6A6E79] mt-0.5">
                Kamu menemukan barang dan ingin mengembalikannya ke pemilik yang tepat.
              </p>
            </div>
            <StatusTag label="LAPOR TEMUAN" tone="amber" fullWidth />
          </div>
        </button>
      </div>

      <AmberButton onClick={onContinue}>Lanjutkan</AmberButton>

      <p className="text-xs text-[#6A6E79] leading-relaxed">
        Tips keamanan: jangan tampilkan nomor identitas, alamat, atau data pribadi pada foto.
      </p>
    </div>
  );
}

interface ReportFormScreenProps {
  kind: ReportKind;
  user: UserAccount;
  onChangeKind: (kind: ReportKind) => void;
  onSubmitReport: (payload: {
    title: string;
    category: ItemCategory;
    description: string;
    location: string;
    building: string;
    timeLabel: string;
    contactEmail: string;
    photoDataUrl?: string;
  }) => void;
}

export function ReportFormScreen({
  kind,
  user,
  onChangeKind,
  onSubmitReport,
}: ReportFormScreenProps) {
  const [title, setTitle] = React.useState('');
  const [category, setCategory] = React.useState<ItemCategory>('Dompet');
  const [description, setDescription] = React.useState('');
  const [building, setBuilding] = React.useState('Gedung A');
  const [locationDetail, setLocationDetail] = React.useState('');
  const [timeLabel, setTimeLabel] = React.useState('Hari ini, 14.00');
  const [contactEmail, setContactEmail] = React.useState(user.email);
  const [photoDataUrl, setPhotoDataUrl] = React.useState<string | undefined>();
  const [error, setError] = React.useState('');
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Nama barang wajib diisi agar mudah dikenali.');
      return;
    }
    if (!description.trim()) {
      setError('Tuliskan ciri-ciri khusus barang.');
      return;
    }
    setError('');
    onSubmitReport({
      title: title.trim(),
      category,
      description: description.trim(),
      location: locationDetail.trim() || building,
      building,
      timeLabel: timeLabel.trim() || 'Hari ini',
      contactEmail: contactEmail.trim() || user.email,
      photoDataUrl,
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Detail barang
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Semakin jelas informasi yang diberikan, semakin akurat kandidat kecocokan.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChangeKind(kind === 'HILANG' ? 'TEMUAN' : 'HILANG')}
          className="w-full"
          title="Klik untuk ganti jenis laporan"
        >
          <StatusTag
            label={`JENIS LAPORAN · ${kind}`}
            tone={kind === 'TEMUAN' ? 'green' : 'amber'}
            fullWidth
          />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Foto barang */}
        <FieldCard label="Foto barang">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {photoDataUrl ? (
            <div className="relative mt-1 rounded-xl overflow-hidden border border-[#ECE8DC]">
              <img
                src={photoDataUrl}
                alt="Preview barang"
                className="w-full h-40 object-cover"
              />
              <button
                type="button"
                onClick={() => setPhotoDataUrl(undefined)}
                aria-label="Hapus foto"
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#111317]/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full flex items-center gap-3 py-2 text-left text-xs text-[#6A6E79] hover:text-[#111317] cursor-pointer"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FAF6E8] border border-[#E7E1CF] flex items-center justify-center shrink-0 text-[#111317]">
                <Camera className="w-4 h-4" />
              </span>
              <span>
                Unggah foto yang memperlihatkan bentuk atau warna barang. Hindari data sensitif.
              </span>
            </button>
          )}
        </FieldCard>

        {/* Nama / kategori barang */}
        <FieldCard label="Nama / kategori barang" required>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Dompet kulit hitam / Tumbler biru"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none py-1 mb-2 border-b border-[#F2EFE4]"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-[#111317] text-white'
                    : 'bg-[#FAF6E8] text-[#5C606B] hover:bg-[#EFEAD9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FieldCard>

        {/* Ciri-ciri khusus */}
        <FieldCard label="Ciri-ciri khusus" required>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Warna, merek, goresan, isi, atau tanda yang hanya diketahui pemilik."
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none resize-none py-1"
          />
        </FieldCard>

        {/* Lokasi dan waktu */}
        <FieldCard label="Lokasi dan waktu">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <select
              value={building}
              onChange={(e) => setBuilding(e.target.value)}
              aria-label="Pilih gedung"
              className="w-full text-xs sm:text-sm text-[#111317] bg-[#FAF6E8] border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none"
            >
              {CAMPUS_LOCATIONS.filter((l) => l !== 'Semua lokasi').map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={timeLabel}
              onChange={(e) => setTimeLabel(e.target.value)}
              placeholder="Perkiraan waktu (mis. Hari ini, 10.30)"
              className="w-full text-xs sm:text-sm text-[#111317] bg-[#FAF6E8] border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none"
            />
          </div>
          <input
            type="text"
            value={locationDetail}
            onChange={(e) => setLocationDetail(e.target.value)}
            placeholder="Detail area / ruangan (mis. Ruang Delta 201 atau dekat tangga)"
            className="w-full mt-2 text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none py-1 border-t border-[#F2EFE4]"
          />
        </FieldCard>

        {/* Kontak */}
        <FieldCard label="Kontak yang bisa dihubungi">
          <input
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="Email kampus terhubung otomatis dan tidak dipublikasikan"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none py-1"
          />
          <p className="text-[11px] text-[#7D818C] mt-1">
            Email kampus terhubung otomatis dan tidak dipublikasikan.
          </p>
        </FieldCard>

        {error && (
          <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <AmberButton type="submit">Kirim laporan</AmberButton>
      </form>
    </div>
  );
}

interface MyReportsScreenProps {
  reports: CampusReport[];
  onEditReport: (reportId: string) => void;
  onCreateNew: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export function MyReportsScreen({
  reports,
  onEditReport,
  onCreateNew,
}: MyReportsScreenProps) {
  const myReports = reports.filter((r) => r.isMine);
  const activeCount = myReports.filter((r) => r.progressStatus !== 'SELESAI').length;

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Aktivitas laporan
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Pantau laporan, kandidat kecocokan, dan proses pengembalian barang.
        </p>
      </div>

      <StatusTag
        label={`AKTIF · ${activeCount} LAPORAN`}
        tone="amber"
      />

      <div className="space-y-3">
        {myReports.length === 0 ? (
          <WarmCard className="p-6 text-center">
            <p className="text-sm font-semibold text-[#111317]">
              Belum ada laporan yang kamu buat.
            </p>
            <p className="text-xs text-[#6A6E79] mt-1">
              Buat laporan baru untuk melacak barang hilang atau temuan.
            </p>
          </WarmCard>
        ) : (
          myReports.map((report) => {
            const subline =
              report.progressStatus === 'MENUNGGU SERAH-TERIMA'
                ? 'Kandidat ditemukan'
                : report.progressStatus === 'SELESAI'
                ? 'Barang dikembalikan'
                : 'Belum ada kandidat';

            return (
              <WarmCard
                key={report.id}
                onClick={() => onEditReport(report.id)}
                className="p-4"
              >
                <div className="space-y-2.5">
                  <div>
                    <h2 className="text-base font-bold text-[#111317]">
                      {report.title}
                    </h2>
                    <p className="text-xs text-[#6A6E79] mt-0.5 tabular-nums">
                      Laporan #{report.code} · {subline}
                    </p>
                  </div>
                  <StatusTag
                    label={report.progressStatus}
                    tone={
                      report.progressStatus === 'SELESAI' ? 'green' : 'amber'
                    }
                    fullWidth
                  />
                </div>
              </WarmCard>
            );
          })
        )}
      </div>

      <AmberButton onClick={onCreateNew}>Buat laporan baru</AmberButton>
    </div>
  );
}

interface EditReportScreenProps {
  report: CampusReport;
  onSave: (updated: CampusReport) => void;
  onCloseReport: (reportId: string) => void;
}

export function EditReportScreen({
  report,
  onSave,
  onCloseReport,
}: EditReportScreenProps) {
  const [title, setTitle] = React.useState(report.title);
  const [category, setCategory] = React.useState<ItemCategory>(report.category);
  const [description, setDescription] = React.useState(report.description);
  const [locationAndTime, setLocationAndTime] = React.useState(
    `${report.location} · ${report.timeLabel}`
  );
  const [progressStatus, setProgressStatus] =
    React.useState<ReportProgressStatus>(report.progressStatus);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = locationAndTime.split('·').map((s) => s.trim());
    onSave({
      ...report,
      title: title.trim() || report.title,
      category,
      description: description.trim() || report.description,
      location: parts[0] || report.location,
      timeLabel: parts[1] || report.timeLabel,
      progressStatus,
    });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Kelola laporan
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Perbarui informasi, ubah status, atau tutup laporan jika barang sudah kembali.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            ID LAPORAN
          </p>
          <p className="text-sm font-semibold text-[#111317] tabular-nums">
            {report.code} · {progressStatus === 'SELESAI' ? 'Selesai' : 'Aktif'}
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            NAMA BARANG
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full text-sm font-medium text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            KATEGORI
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ItemCategory)}
            className="w-full text-sm font-medium text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            DESKRIPSI
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full text-sm text-[#111317] bg-transparent focus:outline-none resize-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            LOKASI DAN WAKTU
          </label>
          <input
            type="text"
            value={locationAndTime}
            onChange={(e) => setLocationAndTime(e.target.value)}
            className="w-full text-sm text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            STATUS LAPORAN
          </label>
          <select
            value={progressStatus}
            onChange={(e) =>
              setProgressStatus(e.target.value as ReportProgressStatus)
            }
            className="w-full text-sm font-medium text-[#111317] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          >
            <option value="DALAM PENCARIAN">Aktif mencari kecocokan</option>
            <option value="MENUNGGU SERAH-TERIMA">Menunggu serah-terima</option>
            <option value="SELESAI">Selesai / Barang dikembalikan</option>
          </select>
        </div>

        <AmberButton type="submit">Simpan perubahan</AmberButton>
      </form>

      <SecondaryButton
        onClick={() => onCloseReport(report.id)}
        className="bg-[#EFECE3] border-[#E3DEC9] hover:bg-[#E7E2D5]"
      >
        Tandai barang sudah ditemukan / tutup laporan
      </SecondaryButton>
    </div>
  );
}
