export type ScreenId =
  | 'home'
  | 'sign-in'
  | 'report-type'
  | 'report-form'
  | 'match-results'
  | 'verification'
  | 'match-confirmed'
  | 'handover'
  | 'my-reports'
  | 'notifications'
  | 'profile'
  | 'sign-up'
  | 'search'
  | 'report-detail'
  | 'edit-report'
  | 'help';

export type ReportKind = 'HILANG' | 'TEMUAN';

export type ItemCategory =
  | 'Dompet'
  | 'Elektronik'
  | 'Aksesori'
  | 'Botol Minum'
  | 'Dokumen'
  | 'Tas';

export type ReportProgressStatus =
  | 'DALAM PENCARIAN'
  | 'MENUNGGU SERAH-TERIMA'
  | 'SELESAI';

export interface CampusReport {
  id: string;
  code: string;
  title: string;
  kind: ReportKind;
  category: ItemCategory;
  location: string;
  building: string;
  timeLabel: string;
  dateISO: string;
  daysAgo: number;
  description: string;
  photoDataUrl?: string;
  contactEmail: string;
  isMine: boolean;
  progressStatus: ReportProgressStatus;
  matchScore?: number;
  handover?: HandoverPlan;
}

export interface HandoverPlan {
  primaryPoint: string;
  alternatePoint: string;
  schedule: string;
  note: string;
}

export interface VerificationAnswers {
  q1: string;
  q2: string;
  q3: string;
  note: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  tag: 'BARU' | 'PENTING' | 'HARI INI' | 'INFO';
  unread: boolean;
  targetScreen: ScreenId;
  targetReportId?: string;
}

export interface UserAccount {
  signedIn: boolean;
  fullName: string;
  email: string;
  npm: string;
  notifyMatches: boolean;
  notifyHandover: boolean;
  hideContactPublicly: boolean;
  requireVerificationQuestions: boolean;
}
