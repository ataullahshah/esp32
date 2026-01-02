export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: 'admin' | 'member';
  walletBalance: number;
  status: 'active' | 'inactive';
  dailyTransactionLimit: number;
  nfcCardId?: string;
};

export type Transaction = {
  id: string;
  type: 'p2p' | 'merchant' | 'top-up';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  timestamp: Date;
  fromUserId: string;
  fromUserName?: string;
  fromUserAvatar?: string;
  toUserId: string;
  toUserName?: string;
  toUserAvatar?: string;
  terminalId?: string;
  description: string;
};

export type Terminal = {
  id: string;
  location: string;
  status: 'active' | 'inactive';
  fixedAmount: number | null;
  administrator: string;
};
