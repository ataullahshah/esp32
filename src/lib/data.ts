import type { User, Transaction, Terminal } from './types';
import { PlaceHolderImages } from './placeholder-images';

const userAvatars = PlaceHolderImages.filter(p => p.imageHint.includes('person'));

const getRandomAvatar = (index: number) => userAvatars[index % userAvatars.length]?.imageUrl || 'https://picsum.photos/seed/default/100/100';

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Admin User',
    email: 'admin@smartpay.com',
    avatarUrl: getRandomAvatar(0),
    role: 'admin',
    walletBalance: 10000.0,
    status: 'active',
    dailyTransactionLimit: 5000,
    nfcCardId: 'A1-B2-C3-D4',
  },
  {
    id: 'user-2',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    avatarUrl: getRandomAvatar(1),
    role: 'member',
    walletBalance: 580.5,
    status: 'active',
    dailyTransactionLimit: 500,
    nfcCardId: '11-22-33-44',
  },
  {
    id: 'user-3',
    name: 'Bob Williams',
    email: 'bob@example.com',
    avatarUrl: getRandomAvatar(2),
    role: 'member',
    walletBalance: 1250.75,
    status: 'active',
    dailyTransactionLimit: 1000,
    nfcCardId: '55-66-77-88',
  },
  {
    id: 'user-4',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    avatarUrl: getRandomAvatar(3),
    role: 'member',
    walletBalance: 75.20,
    status: 'inactive',
    dailyTransactionLimit: 200,
  },
  {
    id: 'user-5',
    name: 'Diana Prince',
    email: 'diana@example.com',
    avatarUrl: getRandomAvatar(4),
    role: 'member',
    walletBalance: 3200.0,
    status: 'active',
    dailyTransactionLimit: 1500,
    nfcCardId: '99-AA-BB-CC',
  },
];

const findUser = (id: string) => users.find(u => u.id === id);

export const transactions: Transaction[] = [
  {
    id: 'txn-1',
    type: 'merchant',
    amount: 15.5,
    status: 'completed',
    timestamp: new Date('2024-07-22T09:00:00'),
    fromUserId: 'user-2',
    toUserId: 'user-1', // Merchant/Admin
    terminalId: 'term-1',
    description: 'Coffee Shop',
  },
  {
    id: 'txn-2',
    type: 'p2p',
    amount: 50.0,
    status: 'completed',
    timestamp: new Date('2024-07-21T18:30:00'),
    fromUserId: 'user-3',
    toUserId: 'user-2',
    description: 'Dinner split',
  },
  {
    id: 'txn-3',
    type: 'top-up',
    amount: 200.0,
    status: 'completed',
    timestamp: new Date('2024-07-21T12:00:00'),
    fromUserId: 'external',
    toUserId: 'user-2',
    description: 'Wallet Top-Up',
  },
  {
    id: 'txn-4',
    type: 'merchant',
    amount: 250.0,
    status: 'completed',
    timestamp: new Date('2024-07-20T14:45:00'),
    fromUserId: 'user-5',
    toUserId: 'user-1',
    terminalId: 'term-2',
    description: 'Bookstore Purchase',
  },
  {
    id: 'txn-5',
    type: 'p2p',
    amount: 20.0,
    status: 'completed',
    timestamp: new Date('2024-07-20T11:00:00'),
    fromUserId: 'user-2',
    toUserId: 'user-5',
    description: 'Movie tickets',
  },
  {
    id: 'txn-6',
    type: 'merchant',
    amount: 8.75,
    status: 'completed',
    timestamp: new Date('2024-07-19T08:30:00'),
    fromUserId: 'user-3',
    toUserId: 'user-1',
    terminalId: 'term-1',
    description: 'Bakery',
  },
  {
    id: 'txn-7',
    type: 'merchant',
    amount: 120.0,
    status: 'pending',
    timestamp: new Date('2024-07-22T10:00:00'),
    fromUserId: 'user-2',
    toUserId: 'user-1',
    terminalId: 'term-3',
    description: 'Online Store - Pending',
  },
   {
    id: 'txn-8',
    type: 'p2p',
    amount: 100.0,
    status: 'failed',
    timestamp: new Date('2024-07-18T15:00:00'),
    fromUserId: 'user-4',
    toUserId: 'user-3',
    description: 'Payment failed',
  }
].map(tx => {
    const fromUser = findUser(tx.fromUserId);
    const toUser = findUser(tx.toUserId);
    return {
        ...tx,
        fromUserName: fromUser?.name,
        fromUserAvatar: fromUser?.avatarUrl,
        toUserName: toUser?.name,
        toUserAvatar: toUser?.avatarUrl,
    }
});

export const terminals: Terminal[] = [
  {
    id: 'term-1',
    location: 'Main Cafeteria',
    status: 'active',
    fixedAmount: null,
    administrator: 'Admin User',
  },
  {
    id: 'term-2',
    location: 'University Bookstore',
    status: 'active',
    fixedAmount: null,
    administrator: 'Admin User',
  },
  {
    id: 'term-3',
    location: 'Library Vending Machine',
    status: 'active',
    fixedAmount: 2.50,
    administrator: 'Admin User',
  },
  {
    id: 'term-4',
    location: 'Gym Entrance',
    status: 'inactive',
    fixedAmount: 5.0,
    administrator: 'Admin User',
  },
];
