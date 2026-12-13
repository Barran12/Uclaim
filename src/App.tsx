import React from 'react';
import {Layout} from './components/Layout';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  INITIAL_USER,
} from './data/seed';
import {SignInScreen, SignUpScreen} from './screens/AuthScreens';
import {HelpScreen, NotificationsScreen, ProfileScreen} from './screens/AccountScreens';
import {ReportDetailScreen, SearchScreen} from './screens/ExploreScreens';
import {HomeScreen} from './screens/HomeScreen';
import {
  EditReportScreen,
  MyReportsScreen,
  ReportFormScreen,
  ReportTypeScreen,
} from './screens/ReportScreens';
import {
  HandoverScreen,
  MatchConfirmedScreen,
  MatchResultsScreen,
  VerificationScreen,
} from './screens/VerificationScreens';
import {
  CampusReport,
  HandoverPlan,
  ItemCategory,
  NotificationItem,
  ReportKind,
  ScreenId,
  UserAccount,
  VerificationAnswers,
} from './types';

const STORAGE_KEY = 'uclaim_feb_unpad_state_v1';

interface StoredState {
  user: UserAccount;
  reports: CampusReport[];
  notifications: NotificationItem[];
}

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredState;
      if (parsed && Array.isArray(parsed.reports) && parsed.user) {
        return parsed;
      }
    }
  } catch {
    // Fallback to initial seed
  }
  return {
    user: INITIAL_USER,
    reports: INITIAL_REPORTS,
    notifications: INITIAL_NOTIFICATIONS,
  };
}

export default function App() {
  const initial = React.useMemo(() => loadInitialState(), []);

  const [user, setUser] = React.useState<UserAccount>(initial.user);
  const [reports, setReports] = React.useState<CampusReport[]>(initial.reports);
  const [notifications, setNotifications] = React.useState<NotificationItem[]>(
    initial.notifications
  );

  const [history, setHistory] = React.useState<ScreenId[]>(['home']);
  const [pendingReportKind, setPendingReportKind] =
    React.useState<ReportKind>('HILANG');
  const [postAuthScreen, setPostAuthScreen] = React.useState<ScreenId | null>(
    null
  );
  const [activeReportId, setActiveReportId] = React.useState<string>(
    initial.reports[0]?.id ?? 'rep-uc-0248'
  );
  const [searchQuery, setSearchQuery] = React.useState('');
  const [verificationAnswers, setVerificationAnswers] =
    React.useState<VerificationAnswers>({
      q1: '',
      q2: '',
      q3: '',
      note: '',
    });
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const currentScreen = history[history.length - 1] ?? 'home';

  React.useEffect(() => {
    try {
      const stateToSave: StoredState = {user, reports, notifications};
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch {
      // Ignore storage quota errors
    }
  }, [user, reports, notifications]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const navigate = (screen: ScreenId) => {
    setHistory((prev) =>
      prev[prev.length - 1] === screen ? prev : [...prev, screen]
    );
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleBack = () => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : ['home']));
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const activeReport =
    reports.find((r) => r.id === activeReportId) ?? reports[0];

  const matchCandidates = React.useMemo(() => {
    const foundReports = reports.filter((r) => r.kind === 'TEMUAN');
    return foundReports.length > 0 ? foundReports.slice(0, 3) : reports.slice(0, 3);
  }, [reports]);

  const handleStartReport = (kind: ReportKind) => {
    setPendingReportKind(kind);
    if (!user.signedIn) {
      setPostAuthScreen('report-type');
      navigate('sign-in');
    } else {
      navigate('report-type');
    }
  };

  const handleSignIn = (email: string) => {
    const derivedName =
      user.fullName !== 'Mahasiswa Unpad'
        ? user.fullName
        : email
            .split('@')[0]
            .replace(/[._]/g, ' ')
            .replace(/\b\w/g, (c) => c.toUpperCase());

    setUser((prev) => ({
      ...prev,
      signedIn: true,
      email,
      fullName: derivedName || 'Mahasiswa Unpad',
    }));
    showToast('Berhasil masuk dengan akun Unpad.');
    const next = postAuthScreen ?? 'home';
    setPostAuthScreen(null);
    navigate(next);
  };

  const handleSignUp = (payload: {
    fullName: string;
    email: string;
    npm: string;
  }) => {
    setUser((prev) => ({
      ...prev,
      signedIn: true,
      fullName: payload.fullName,
      email: payload.email,
      npm: payload.npm,
    }));
    showToast('Akun UClaim berhasil dibuat.');
    const next = postAuthScreen ?? 'home';
    setPostAuthScreen(null);
    navigate(next);
  };

  const handleCreateReport = (payload: {
    title: string;
    category: ItemCategory;
    description: string;
    location: string;
    building: string;
    timeLabel: string;
    contactEmail: string;
    photoDataUrl?: string;
  }) => {
    const newCode = `UC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newReport: CampusReport = {
      id: `rep-${Date.now()}`,
      code: newCode,
      title: payload.title,
      kind: pendingReportKind,
      category: payload.category,
      location: payload.location,
      building: payload.building,
      timeLabel: payload.timeLabel,
      dateISO: '2026-12-13',
      daysAgo: 0,
      description: payload.description,
      photoDataUrl: payload.photoDataUrl,
      contactEmail: payload.contactEmail,
      isMine: true,
      progressStatus: 'DALAM PENCARIAN',
    };

    setReports((prev) => [newReport, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Laporan diterima',
        message: `Laporan #${newCode} (${payload.title}) berhasil dipublikasikan.`,
        tag: 'BARU',
        unread: true,
        targetScreen: 'edit-report',
        targetReportId: newReport.id,
      },
      ...prev,
    ]);
    setActiveReportId(newReport.id);
    showToast(`Laporan #${newCode} berhasil dikirim.`);
    navigate('match-results');
  };

  const handleSubmitVerification = (answers: VerificationAnswers) => {
    setVerificationAnswers(answers);
    setReports((prev) =>
      prev.map((r) =>
        r.id === activeReport.id
          ? {...r, progressStatus: 'MENUNGGU SERAH-TERIMA'}
          : r
      )
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Verifikasi berhasil',
        message: `Klaim #${activeReport.code} telah terverifikasi. Atur jadwal serah-terima.`,
        tag: 'PENTING',
        unread: true,
        targetScreen: 'match-confirmed',
        targetReportId: activeReport.id,
      },
      ...prev,
    ]);
    showToast('Jawaban verifikasi diterima dan disetujui.');
    navigate('match-confirmed');
  };

  const handleConfirmHandover = (plan: HandoverPlan) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === activeReport.id
          ? {...r, handover: plan, progressStatus: 'MENUNGGU SERAH-TERIMA'}
          : r
      )
    );
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: 'Pengingat serah-terima',
        message: `Pertemuan dijadwalkan di ${plan.primaryPoint} (${plan.schedule}).`,
        tag: 'HARI INI',
        unread: true,
        targetScreen: 'handover',
        targetReportId: activeReport.id,
      },
      ...prev,
    ]);
    showToast('Jadwal serah-terima berhasil dikonfirmasi.');
    navigate('my-reports');
  };

  const handleSaveEditedReport = (updated: CampusReport) => {
    setReports((prev) =>
      prev.map((r) => (r.id === updated.id ? updated : r))
    );
    showToast(`Perubahan laporan #${updated.code} disimpan.`);
    navigate('my-reports');
  };

  const handleCloseReport = (reportId: string) => {
    setReports((prev) =>
      prev.map((r) =>
        r.id === reportId ? {...r, progressStatus: 'SELESAI'} : r
      )
    );
    showToast('Laporan ditandai selesai.');
    navigate('my-reports');
  };

  const handleOpenNotification = (notif: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? {...n, unread: false} : n))
    );
    if (notif.targetReportId) {
      setActiveReportId(notif.targetReportId);
    }
    navigate(notif.targetScreen);
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <Layout
      currentScreen={currentScreen}
      onNavigate={navigate}
      onBack={handleBack}
      unreadNotifications={unreadCount}
      user={user}
      toastMessage={toastMessage}
    >
      {currentScreen === 'home' && (
        <HomeScreen
          reports={reports}
          user={user}
          onStartReport={handleStartReport}
          onOpenSearch={(q) => {
            setSearchQuery(q);
            navigate('search');
          }}
          onSelectReport={(id) => {
            setActiveReportId(id);
            navigate('report-detail');
          }}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'sign-in' && (
        <SignInScreen
          user={user}
          onSignIn={handleSignIn}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'sign-up' && (
        <SignUpScreen onSignUp={handleSignUp} onNavigate={navigate} />
      )}

      {currentScreen === 'report-type' && (
        <ReportTypeScreen
          selectedKind={pendingReportKind}
          onSelectKind={setPendingReportKind}
          onContinue={() => navigate('report-form')}
        />
      )}

      {currentScreen === 'report-form' && (
        <ReportFormScreen
          kind={pendingReportKind}
          user={user}
          onChangeKind={setPendingReportKind}
          onSubmitReport={handleCreateReport}
        />
      )}

      {currentScreen === 'match-results' && (
        <MatchResultsScreen
          candidates={matchCandidates}
          selectedCandidateId={activeReport.id}
          onSelectCandidate={(id) => setActiveReportId(id)}
          onInspectTop={() => {
            if (!matchCandidates.some((c) => c.id === activeReportId)) {
              setActiveReportId(matchCandidates[0].id);
            }
            navigate('verification');
          }}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'verification' && (
        <VerificationScreen
          targetReport={activeReport}
          initialAnswers={verificationAnswers}
          onSubmitVerification={handleSubmitVerification}
        />
      )}

      {currentScreen === 'match-confirmed' && (
        <MatchConfirmedScreen
          report={activeReport}
          onArrangeHandover={() => navigate('handover')}
        />
      )}

      {currentScreen === 'handover' && (
        <HandoverScreen
          report={activeReport}
          onConfirmSchedule={handleConfirmHandover}
        />
      )}

      {currentScreen === 'my-reports' && (
        <MyReportsScreen
          reports={reports}
          onEditReport={(id) => {
            setActiveReportId(id);
            navigate('edit-report');
          }}
          onCreateNew={() => navigate('report-type')}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'notifications' && (
        <NotificationsScreen
          notifications={notifications}
          onOpenNotification={handleOpenNotification}
          onMarkAllRead={() =>
            setNotifications((prev) => prev.map((n) => ({...n, unread: false})))
          }
        />
      )}

      {currentScreen === 'profile' && (
        <ProfileScreen
          user={user}
          onUpdateUser={(next) => {
            setUser(next);
            showToast('Profil diperbarui.');
          }}
          onSignOut={() => {
            setUser((prev) => ({...prev, signedIn: false}));
            showToast('Kamu telah keluar dari akun.');
            navigate('sign-in');
          }}
          onNavigate={navigate}
        />
      )}

      {currentScreen === 'search' && (
        <SearchScreen
          reports={reports}
          query={searchQuery}
          onQueryChange={setSearchQuery}
          onSelectReport={(id) => {
            setActiveReportId(id);
            navigate('report-detail');
          }}
        />
      )}

      {currentScreen === 'report-detail' && (
        <ReportDetailScreen
          report={activeReport}
          onClaimOwnership={(id) => {
            setActiveReportId(id);
            navigate('verification');
          }}
          onEditOwnReport={(id) => {
            setActiveReportId(id);
            navigate('edit-report');
          }}
        />
      )}

      {currentScreen === 'edit-report' && (
        <EditReportScreen
          report={activeReport}
          onSave={handleSaveEditedReport}
          onCloseReport={handleCloseReport}
        />
      )}

      {currentScreen === 'help' && <HelpScreen />}
    </Layout>
  );
}
