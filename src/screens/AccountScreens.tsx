import React from 'react';
import {Check, ChevronDown, ChevronUp, Copy, LogOut} from 'lucide-react';
import {
  AmberButton,
  SecondaryButton,
  StatusTag,
  WarmCard,
} from '../components/UiPrimitives';
import {NotificationItem, ScreenId, UserAccount} from '../types';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  onOpenNotification: (notif: NotificationItem) => void;
  onMarkAllRead: () => void;
}

export function NotificationsScreen({
  notifications,
  onOpenNotification,
  onMarkAllRead,
}: NotificationsScreenProps) {
  const hasUnread = notifications.some((n) => n.unread);

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1.5">
          <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
            Notifikasi
          </h1>
          <p className="text-sm text-[#5C606B] leading-relaxed">
            Pembaruan terbaru tentang laporan dan proses pencocokanmu.
          </p>
        </div>
        {hasUnread && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="text-xs font-semibold text-[#664A03] hover:underline shrink-0 pt-2 cursor-pointer"
          >
            Tandai dibaca
          </button>
        )}
      </div>

      <div className="space-y-3">
        {notifications.map((item) => (
          <WarmCard
            key={item.id}
            onClick={() => onOpenNotification(item)}
            className={`p-4 ${item.unread ? 'border-[#F6B817]/70' : ''}`}
          >
            <div className="space-y-2.5">
              <div>
                <h2 className="text-base font-bold text-[#111317]">{item.title}</h2>
                <p className="text-xs text-[#6A6E79] mt-0.5 leading-relaxed">
                  {item.message}
                </p>
              </div>
              {item.tag !== 'INFO' && (
                <StatusTag label={item.tag} tone="amber" fullWidth />
              )}
            </div>
          </WarmCard>
        ))}
      </div>
    </div>
  );
}

interface ProfileScreenProps {
  user: UserAccount;
  onUpdateUser: (next: UserAccount) => void;
  onSignOut: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export function ProfileScreen({
  user,
  onUpdateUser,
  onSignOut,
  onNavigate,
}: ProfileScreenProps) {
  const [openSection, setOpenSection] = React.useState<
    'account' | 'notif' | 'privacy' | null
  >(null);
  const [editName, setEditName] = React.useState(user.fullName);
  const [editEmail, setEditEmail] = React.useState(user.email);
  const [editNpm, setEditNpm] = React.useState(user.npm);

  React.useEffect(() => {
    setEditName(user.fullName);
    setEditEmail(user.email);
    setEditNpm(user.npm);
  }, [user]);

  const initials =
    user.fullName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'MB';

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      fullName: editName.trim() || user.fullName,
      email: editEmail.trim() || user.email,
      npm: editNpm.trim() || user.npm,
    });
    setOpenSection(null);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Profil pengguna
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Kelola informasi akun dan preferensi keamanan.
        </p>
      </div>

      {/* User Identity Card */}
      <WarmCard className="p-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#111317] text-[#F6B817] font-extrabold text-base flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-bold text-[#111317] truncate">
              {user.fullName}
            </h2>
            <p className="text-xs text-[#6A6E79] truncate">
              {user.email} · {user.signedIn ? 'Akun terverifikasi' : 'Mode tamu'}
            </p>
          </div>
        </div>
      </WarmCard>

      <div className="space-y-3">
        {/* Data akun */}
        <WarmCard className="p-4">
          <button
            type="button"
            onClick={() =>
              setOpenSection((prev) => (prev === 'account' ? null : 'account'))
            }
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div>
              <h3 className="text-base font-bold text-[#111317]">Data akun</h3>
              <p className="text-xs text-[#6A6E79] mt-0.5">
                Nama, email kampus, dan status verifikasi
              </p>
            </div>
            {openSection === 'account' ? (
              <ChevronUp className="w-4 h-4 text-[#6A6E79]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#6A6E79]" />
            )}
          </button>

          {openSection === 'account' && (
            <form
              onSubmit={handleSaveAccount}
              className="mt-4 pt-3 border-t border-[#EFECE3] space-y-3"
            >
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
                  Nama lengkap
                </label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full text-sm text-[#111317] bg-[#FAF6E8] border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
                  Email kampus
                </label>
                <input
                  type="email"
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full text-sm text-[#111317] bg-[#FAF6E8] border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
                  NPM
                </label>
                <input
                  type="text"
                  value={editNpm}
                  onChange={(e) => setEditNpm(e.target.value)}
                  className="w-full text-sm text-[#111317] bg-[#FAF6E8] border border-[#E7E1CF] rounded-xl px-3 py-2 focus:outline-none focus:border-[#F6B817] tabular-nums"
                />
              </div>
              <AmberButton type="submit">Simpan profil</AmberButton>
            </form>
          )}
        </WarmCard>

        {/* Preferensi notifikasi */}
        <WarmCard className="p-4">
          <button
            type="button"
            onClick={() =>
              setOpenSection((prev) => (prev === 'notif' ? null : 'notif'))
            }
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div>
              <h3 className="text-base font-bold text-[#111317]">
                Preferensi notifikasi
              </h3>
              <p className="text-xs text-[#6A6E79] mt-0.5">
                Atur pemberitahuan kandidat cocok dan status laporan
              </p>
            </div>
            {openSection === 'notif' ? (
              <ChevronUp className="w-4 h-4 text-[#6A6E79]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#6A6E79]" />
            )}
          </button>

          {openSection === 'notif' && (
            <div className="mt-4 pt-3 border-t border-[#EFECE3] space-y-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-xs font-medium text-[#111317]">
                  Kandidat cocok ditemukan
                </span>
                <input
                  type="checkbox"
                  checked={user.notifyMatches}
                  onChange={(e) =>
                    onUpdateUser({...user, notifyMatches: e.target.checked})
                  }
                  className="w-4 h-4 accent-[#F6B817]"
                />
              </label>
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-xs font-medium text-[#111317]">
                  Pengingat jadwal serah-terima
                </span>
                <input
                  type="checkbox"
                  checked={user.notifyHandover}
                  onChange={(e) =>
                    onUpdateUser({...user, notifyHandover: e.target.checked})
                  }
                  className="w-4 h-4 accent-[#F6B817]"
                />
              </label>
              <button
                type="button"
                onClick={() => onNavigate('notifications')}
                className="w-full mt-1 py-2 px-3 rounded-xl bg-[#FAF6E8] hover:bg-[#EFEAD9] text-xs font-semibold text-[#111317] transition-colors cursor-pointer"
              >
                Lihat daftar notifikasi
              </button>
            </div>
          )}
        </WarmCard>

        {/* Privasi & keamanan */}
        <WarmCard className="p-4">
          <button
            type="button"
            onClick={() =>
              setOpenSection((prev) => (prev === 'privacy' ? null : 'privacy'))
            }
            className="w-full flex items-center justify-between text-left cursor-pointer"
          >
            <div>
              <h3 className="text-base font-bold text-[#111317]">
                Privasi &amp; keamanan
              </h3>
              <p className="text-xs text-[#6A6E79] mt-0.5">
                Panduan foto aman, pertanyaan verifikasi, dan data pribadi
              </p>
            </div>
            {openSection === 'privacy' ? (
              <ChevronUp className="w-4 h-4 text-[#6A6E79]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#6A6E79]" />
            )}
          </button>

          {openSection === 'privacy' && (
            <div className="mt-4 pt-3 border-t border-[#EFECE3] space-y-3">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-xs font-medium text-[#111317]">
                  Sembunyikan email kampus di halaman publik
                </span>
                <input
                  type="checkbox"
                  checked={user.hideContactPublicly}
                  onChange={(e) =>
                    onUpdateUser({
                      ...user,
                      hideContactPublicly: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#F6B817]"
                />
              </label>
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-xs font-medium text-[#111317]">
                  Wajibkan pertanyaan verifikasi untuk klaim
                </span>
                <input
                  type="checkbox"
                  checked={user.requireVerificationQuestions}
                  onChange={(e) =>
                    onUpdateUser({
                      ...user,
                      requireVerificationQuestions: e.target.checked,
                    })
                  }
                  className="w-4 h-4 accent-[#F6B817]"
                />
              </label>
            </div>
          )}
        </WarmCard>

        {/* Pusat bantuan */}
        <WarmCard onClick={() => onNavigate('help')} className="p-4">
          <h3 className="text-base font-bold text-[#111317]">Pusat bantuan</h3>
          <p className="text-xs text-[#6A6E79] mt-0.5">
            FAQ, laporkan kendala, dan hubungi pengelola
          </p>
        </WarmCard>
      </div>

      {user.signedIn ? (
        <SecondaryButton onClick={onSignOut}>
          <LogOut className="w-4 h-4" />
          <span>Keluar akun</span>
        </SecondaryButton>
      ) : (
        <AmberButton onClick={() => onNavigate('sign-in')}>
          Masuk dengan email Unpad
        </AmberButton>
      )}
    </div>
  );
}

export function HelpScreen() {
  const [copied, setCopied] = React.useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('support@uclaim.unpad.ac.id');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const faqItems = [
    {
      q: 'BAGAIMANA CARA MELAPORKAN BARANG?',
      a: 'Pilih jenis laporan, isi detail barang, lalu kirim.',
    },
    {
      q: 'BAGAIMANA SISTEM MENEMUKAN KECOCOKAN?',
      a: 'Sistem membandingkan kategori, lokasi, waktu, dan ciri barang.',
    },
    {
      q: 'BAGAIMANA MEMBUKTIKAN KEPEMILIKAN?',
      a: 'Jawab pertanyaan verifikasi yang hanya diketahui pemilik.',
    },
    {
      q: 'DIMANA PROSES SERAH-TERIMA DILAKUKAN?',
      a: 'Pilih titik publik di area kampus dan sepakati jadwal.',
    },
    {
      q: 'KEAMANAN',
      a: 'Jangan membagikan OTP, kata sandi, atau data pribadi kepada pengguna lain.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Pusat bantuan
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Panduan singkat menggunakan UClaim dengan aman dan nyaman.
        </p>
      </div>

      <div className="space-y-3">
        {faqItems.map((item) => (
          <WarmCard key={item.q} className="p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
              {item.q}
            </p>
            <p className="text-sm text-[#111317] mt-1.5 leading-relaxed">
              {item.a}
            </p>
          </WarmCard>
        ))}

        <WarmCard className="p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#6A6E79]">
            HUBUNGI BANTUAN
          </p>
          <div className="flex items-center justify-between gap-3 mt-1.5">
            <a
              href="mailto:support@uclaim.unpad.ac.id"
              className="text-sm font-medium text-[#111317] underline underline-offset-2"
            >
              Email: support@uclaim.unpad.ac.id
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF6E8] hover:bg-[#EFEAD9] text-xs font-semibold text-[#111317] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#215937]" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin</span>
                </>
              )}
            </button>
          </div>
        </WarmCard>
      </div>
    </div>
  );
}
