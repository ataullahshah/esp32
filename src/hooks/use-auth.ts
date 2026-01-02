'use client';
import { useSearchParams } from 'next/navigation';
import { users } from '@/lib/data';
import type { User } from '@/lib/types';

const adminUser = users.find(u => u.role === 'admin') as User;
const memberUser = users.find(u => u.email === 'alice@example.com') as User;

export function useAuth() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role');

  const user = role === 'admin' ? adminUser : memberUser;

  return { user };
}
