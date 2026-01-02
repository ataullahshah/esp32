'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { UetPeshawarLogo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Users,
  Terminal,
  Settings,
  CircleHelp,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

const memberNav = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Transactions', href: '/transactions', icon: ArrowRightLeft },
  { name: 'Send Money', href: '/send', icon: ArrowRightLeft },
];

const adminNav = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Users', href: '/admin/users', icon: Users },
  { name: 'Terminals', href: '/admin/terminals', icon: Terminal },
];

export function AppSidebar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const role = searchParams.get('role');
  const navItems = user.role === 'admin' ? adminNav : memberNav;

  const isActive = (href: string) => {
    // Handle exact match for admin overview
    if (href === '/admin') return pathname === href;
    return pathname.startsWith(href) && href !== '/dashboard' || pathname === href;
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href={role === 'admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2">
          <UetPeshawarLogo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tight">UET SmartPay</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item.href)}
                  tooltip={{ children: item.name }}
                >
                  <Link href={`${item.href}${role === 'admin' ? '?role=admin' : ''}`}>
                    <item.icon />
                    <span>{item.name}</span>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: 'Settings' }}>
              <Settings />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={{ children: 'Support' }}>
              <CircleHelp />
              <span>Support</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
