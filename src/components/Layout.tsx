import React from 'react';
import {ArrowLeft, Clock, Home, Search, User} from 'lucide-react';
import {ScreenId, UserAccount} from '../types';

interface LayoutProps {
  currentScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onBack: () => void;
  unreadNotifications: number;
  user: UserAccount;
  toastMessage: string | null;
  children: React.ReactNode;
}

const TAB_SCREENS: ScreenId[] = [
  'home',
  'my-reports',
  'notifications',
  'profile',
];

const SUBTLE_HEADER_SCREENS: ScreenId[] = [
  'search',
  'report-detail',
  'edit-report',
  'help',
];

export function Layout({
  currentScreen,
  onNavigate,
  onBack,
  toastMessage,
  children,
}: LayoutProps) {
  const showBottomTabs = TAB_SCREENS.includes(currentScreen);
  const isSubtleHeader = SUBTLE_HEADER_SCREENS.includes(currentScreen);

  return (
    <div className="min-h-screen w-full bg-[#FDFBF2] sm:bg-[#EAE5D7] sm:flex sm:items-center sm:justify-center sm:py-6 sm:px-4">
      {/* iPhone 16 exact dimensions: 393 x 852 px */}
      <div className="w-full max-w-[393px] min-h-screen sm:min-h-0 sm:h-[852px] mx-auto bg-[#FDFBF2] text-[#111317] flex flex-col sm:rounded-[32px] sm:border sm:border-[#DDD6C2] sm:shadow-[0_20px_60px_rgba(17,19,23,0.12)] overflow-hidden relative">
        {/* Top Bar matching Figma */}
        <header className="shrink-0 flex items-center justify-between gap-4 px-5 pt-4 pb-2 min-h-[56px] bg-[#FDFBF2] z-20">
          {currentScreen === 'home' ? (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-xl font-extrabold tracking-tight text-[#111317] cursor-pointer"
            >
              UClaim
            </button>
          ) : (
            <button
              type="button"
              onClick={onBack}
              aria-label="Kembali"
              className="w-10 h-10 -ml-2 flex items-center justify-center rounded-full hover:bg-[#EFEAD9] text-[#111317] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
          )}

          {currentScreen !== 'sign-up' && (
            <button
              type="button"
              onClick={() => onNavigate('help')}
              className={
                isSubtleHeader
                  ? 'text-[10px] font-bold tracking-wider text-[#6A6E79] hover:text-[#111317] transition-colors cursor-pointer whitespace-nowrap px-2 py-1'
                  : 'px-4 py-1.5 rounded-full bg-[#F6B817] hover:bg-[#e5aa12] text-[#111317] text-[11px] font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap'
              }
            >
              FEB UNPAD
            </button>
          )}
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto px-5 pt-2 pb-6">
          {toastMessage && (
            <div
              role="status"
              className="mb-4 px-4 py-2.5 rounded-2xl bg-[#111317] text-white text-xs font-medium shadow-md"
            >
              {toastMessage}
            </div>
          )}

          {children}
        </main>

        {/* Bottom Tab Bar matching Figma Screens 01, 09, 10, 11 */}
        {showBottomTabs && (
          <nav
            aria-label="Navigasi utama"
            className="shrink-0 px-5 pb-4 pt-2 bg-[#FDFBF2]"
          >
            <div className="bg-white border border-[#ECE8DC] rounded-2xl shadow-[0_2px_10px_rgba(17,19,23,0.03)] grid grid-cols-4 h-14 items-center">
              {[
                {id: 'home' as ScreenId, label: 'Beranda', icon: Home},
                {id: 'search' as ScreenId, label: 'Cari', icon: Search},
                {id: 'my-reports' as ScreenId, label: 'Aktivitas', icon: Clock},
                {id: 'profile' as ScreenId, label: 'Profil', icon: User},
              ].map((tab) => {
                const Icon = tab.icon;
                const active = currentScreen === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-label={tab.label}
                    onClick={() => onNavigate(tab.id)}
                    className={`flex items-center justify-center min-h-[44px] transition-colors cursor-pointer ${
                      active
                        ? 'text-[#111317]'
                        : 'text-[#8C909B] hover:text-[#111317]'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        active ? 'stroke-[2.4]' : 'stroke-[1.8]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
