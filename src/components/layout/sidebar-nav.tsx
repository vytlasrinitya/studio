'use client';

import {
  BookOpen,
  BrainCircuit,
  CalendarDays,
  LayoutGrid,
  MessageCircle,
  MessagesSquare,
  Bell,
  ScanLine,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const links = [
  {
    href: '/',
    label: 'Dashboard',
    icon: <LayoutGrid />,
  },
  {
    href: '/expert-qa',
    label: 'Expert Q&A',
    icon: <BrainCircuit />,
  },
  {
    href: '/forums',
    label: 'Forums',
    icon: <MessagesSquare />,
  },
  {
    href: '/diagnosis',
    label: 'Diagnosis',
    icon: <ScanLine />,
  },
  {
    href: '/chat',
    label: 'Chat',
    icon: <MessageCircle />,
  },
  {
    href: '/seasonal-tips',
    label: 'Seasonal Tips',
    icon: <CalendarDays />,
  },
  {
    href: '/repository',
    label: 'Knowledge Base',
    icon: <BookOpen />,
  },
  {
    href: '/notifications',
    label: 'Notifications',
    icon: <Bell />,
  },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu className="px-4">
      {links.map((link) => (
        <SidebarMenuItem key={link.href}>
          <Link href={link.href}>
            <SidebarMenuButton
              isActive={pathname === link.href}
              tooltip={link.label}
              asChild
            >
              <div>
                {link.icon}
                <span className="truncate">{link.label}</span>
              </div>
            </SidebarMenuButton>
          </Link>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
