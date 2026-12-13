import React from 'react';
import {Eye, EyeOff, ShieldCheck} from 'lucide-react';
import {
  AmberButton,
  FieldCard,
  SecondaryButton,
  WarmCard,
} from '../components/UiPrimitives';
import {ScreenId, UserAccount} from '../types';

interface SignInScreenProps {
  user: UserAccount;
  onSignIn: (email: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function SignInScreen({user, onSignIn, onNavigate}: SignInScreenProps) {
  const [email, setEmail] = React.useState(
    user.signedIn ? user.email : 'nama@student.unpad.ac.id'
  );
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Masukkan alamat email kampus Unpad yang valid.');
      return;
    }
    if (!password.trim()) {
      setError('Masukkan kata sandi akun kamu terlebih dahulu.');
      return;
    }
    setError('');
    onSignIn(trimmedEmail);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Masuk ke UClaim
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Gunakan email kampus agar komunitas tetap aman dan terverifikasi.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <FieldCard label="Email kampus" required>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@student.unpad.ac.id"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none py-1"
          />
        </FieldCard>

        <FieldCard label="Kata sandi">
          <div className="flex items-center gap-2">
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi akun kampus"
              className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none py-1"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
              className="p-1.5 rounded-lg text-[#6A6E79] hover:text-[#111317] cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </FieldCard>

        {error && (
          <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <AmberButton type="submit">Masuk</AmberButton>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={() => onNavigate('sign-up')}
          className="text-xs font-medium text-[#5C606B] hover:text-[#111317] cursor-pointer"
        >
          Belum punya akun?{' '}
          <span className="font-bold text-[#111317] underline underline-offset-2">
            Daftar dengan email Unpad.
          </span>
        </button>
      </div>

      <WarmCard className="p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#215937] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-sm font-bold text-[#111317]">Privasi terjaga</h2>
            <p className="text-xs text-[#6A6E79] mt-0.5 leading-relaxed">
              Informasi kontak dan detail sensitif tidak ditampilkan secara publik.
            </p>
          </div>
        </div>
      </WarmCard>

      <SecondaryButton onClick={() => onNavigate('search')}>
        Lihat laporan publik
      </SecondaryButton>
    </div>
  );
}

interface SignUpScreenProps {
  onSignUp: (payload: {fullName: string; email: string; npm: string}) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function SignUpScreen({onSignUp, onNavigate}: SignUpScreenProps) {
  const [email, setEmail] = React.useState('');
  const [fullName, setFullName] = React.useState('');
  const [npm, setNpm] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [error, setError] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Email kampus wajib diisi dengan format yang valid.');
      return;
    }
    if (!fullName.trim()) {
      setError('Nama lengkap sesuai identitas kampus wajib diisi.');
      return;
    }
    if (!npm.trim()) {
      setError('NPM wajib diisi.');
      return;
    }
    if (password.length < 8) {
      setError('Kata sandi minimal 8 karakter.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    setError('');
    onSignUp({
      fullName: fullName.trim(),
      email: email.trim(),
      npm: npm.trim(),
    });
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="text-[28px] font-extrabold tracking-tight text-[#111317]">
          Buat akun UClaim
        </h1>
        <p className="text-sm text-[#5C606B] leading-relaxed">
          Daftar menggunakan email institusi agar proses klaim tetap aman.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            EMAIL KAMPUS
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nama@unpad.ac.id"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            NAMA LENGKAP
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nama sesuai identitas kampus"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            NPM
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={npm}
            onChange={(e) => setNpm(e.target.value)}
            placeholder="Masukkan NPM kamu"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5 tabular-nums"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            KATA SANDI
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimal 8 karakter"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        <div className="bg-white rounded-2xl border border-[#ECE8DC] p-4 focus-within:border-[#F6B817] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#6A6E79] mb-1">
            KONFIRMASI KATA SANDI
          </label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Ulangi kata sandi"
            className="w-full text-sm text-[#111317] placeholder:text-[#989CA8] bg-transparent focus:outline-none border-b border-[#EFECE3] pb-1.5"
          />
        </div>

        {error && (
          <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
            {error}
          </p>
        )}

        <AmberButton type="submit">Buat akun</AmberButton>
      </form>

      <div className="text-center">
        <button
          type="button"
          onClick={() => onNavigate('sign-in')}
          className="text-xs font-medium text-[#5C606B] hover:text-[#111317] cursor-pointer"
        >
          Sudah punya akun?{' '}
          <span className="font-bold text-[#111317] underline underline-offset-2">
            Masuk
          </span>
        </button>
      </div>
    </div>
  );
}
