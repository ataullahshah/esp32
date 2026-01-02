'use client';
import React from 'react';
import { useSearchParams } from 'next/navigation';
import { users, admin } from '@/lib/data';
import type { User } from '@/lib/types';

const adminUser: User = {
    card_id: 'admin',
    name: 'Admin',
    email: admin.Email,
    balance: 100000,
    status: 'active',
    role: 'admin',
    phone: '00000000000',
    password: admin.password
};

const memberUser = users.find(u => u.email === 'ali@university.edu') as User;

export function useAuth() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role');
  
  // Using React.useMemo to avoid re-calculating on every render
  const user = React.useMemo(() => {
    if (role === 'admin') {
      return adminUser;
    }
    // In a real app, you'd fetch the logged-in user based on a session
    return memberUser; 
  }, [role]);

  return { user };
}
