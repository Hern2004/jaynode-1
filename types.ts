
export interface Report {
  id: string;
  title: string;
  intro: string;
  price: number; // In USDT
  coverUrl: string; // URL for the cover image
  fileUrl: string; // Mock URL for the actual PDF/File
  author: string;
  createdAt: string;
  tags: string[];
  version: string; // e.g. "v1.0"
  stats: {
    views: number;
    sales: number;
  };
}

export interface UserState {
  isConnected: boolean;
  address: string | null;
  balance: number; // Mock USDT Balance
  unlockedReports: string[]; // Array of Report IDs
  isAdmin: boolean; // NEW: Tracks if the connected wallet is the admin
}

export enum PaymentStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  CONFIRMING = 'CONFIRMING', // Added for detailed flow
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED'
}

export interface CreatorFormState {
  title: string;
  intro: string;
  price: string;
  coverFile: File | null;
  reportFile: File | null;
  tags: string;
}

export type Language = 'en' | 'zh';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}