import { Link, usePage } from '@inertiajs/react';
import {
    Award,
    BellRing,
    CalendarClock,
    CalendarDays,
    CalendarOff,
    ClipboardCheck,
    CreditCard,
    FileClock,
    LayoutGrid,
    MapPinCheckInside,
    MessageSquareText,
    Settings2,
    ShieldAlert,
    Users,
    Wallet,
} from 'lucide-react';
import { NavUser } from '@/components/nav-user';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { useInitials } from '@/hooks/use-initials';
import { roleLabel } from '@/lib/rubelia';
import type { Auth } from '@/types';

export type MenuEntry = {
    title: string;
    shortTitle: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
};

export function getRoleMenuItems(
    role?: string,
    pendingBadges?: { payments?: number; scheduleRequests?: number },
): MenuEntry[] {
    if (role === 'master') {
        return [
            {
                title: 'Ringkasan',
                shortTitle: 'Beranda',
                href: '/dashboard',
                icon: LayoutGrid,
            },
            {
                title: 'Pendaftaran & Murid',
                shortTitle: 'Murid',
                href: '/students',
                icon: Users,
            },
            {
                title: 'Jadwal & Kelas',
                shortTitle: 'Kelas',
                href: '/classes',
                icon: CalendarDays,
            },
            {
                title: 'SPP & Buku Kas',
                shortTitle: 'Keuangan',
                href: '/finance',
                icon: Wallet,
                badge: pendingBadges?.payments,
            },
            {
                title: 'Pengajuan Jadwal & Cuti',
                shortTitle: 'Pengajuan',
                href: '/schedule-requests',
                icon: CalendarClock,
                badge: pendingBadges?.scheduleRequests,
            },
            {
                title: 'Absensi Mentor',
                shortTitle: 'Absen Mentor',
                href: '/mentor-attendance',
                icon: MapPinCheckInside,
            },
            {
                title: 'Absensi Murid',
                shortTitle: 'Absen Murid',
                href: '/attendance',
                icon: ClipboardCheck,
            },
            {
                title: 'Nilai Akademik',
                shortTitle: 'Nilai',
                href: '/grades',
                icon: Award,
            },
            {
                title: 'Evaluasi Mentor',
                shortTitle: 'Evaluasi',
                href: '/evaluations',
                icon: MessageSquareText,
            },
            {
                title: 'Gaji & Kinerja Mentor',
                shortTitle: 'Gaji',
                href: '/mentor-payroll',
                icon: CreditCard,
            },
            {
                title: 'Broadcast Notif HP',
                shortTitle: 'Broadcast',
                href: '/broadcasts',
                icon: BellRing,
            },
            {
                title: 'Akun Staf & Mentor',
                shortTitle: 'Staf',
                href: '/staff-accounts',
                icon: ShieldAlert,
            },
            {
                title: 'Pengaturan Sistem',
                shortTitle: 'Sistem',
                href: '/system-settings',
                icon: Settings2,
            },
        ];
    }

    if (role === 'admin') {
        return [
            {
                title: 'Ringkasan',
                shortTitle: 'Beranda',
                href: '/dashboard',
                icon: LayoutGrid,
            },
            {
                title: 'Pendaftaran & Murid',
                shortTitle: 'Murid',
                href: '/students',
                icon: Users,
            },
            {
                title: 'Jadwal & Kelas',
                shortTitle: 'Kelas',
                href: '/classes',
                icon: CalendarDays,
            },
            {
                title: 'SPP & Buku Kas',
                shortTitle: 'Keuangan',
                href: '/finance',
                icon: Wallet,
                badge: pendingBadges?.payments,
            },
            {
                title: 'Pengajuan Jadwal & Cuti',
                shortTitle: 'Pengajuan',
                href: '/schedule-requests',
                icon: CalendarClock,
                badge: pendingBadges?.scheduleRequests,
            },
            {
                title: 'Absensi Mentor',
                shortTitle: 'Absen Mentor',
                href: '/mentor-attendance',
                icon: MapPinCheckInside,
            },
            {
                title: 'Rekap Absensi Murid',
                shortTitle: 'Absen Murid',
                href: '/attendance',
                icon: ClipboardCheck,
            },
            {
                title: 'Nilai Akademik',
                shortTitle: 'Nilai',
                href: '/grades',
                icon: Award,
            },
            {
                title: 'Evaluasi Mentor',
                shortTitle: 'Evaluasi',
                href: '/evaluations',
                icon: MessageSquareText,
            },
            {
                title: 'Broadcast Notif HP',
                shortTitle: 'Broadcast',
                href: '/broadcasts',
                icon: BellRing,
            },
        ];
    }

    if (role === 'mentor') {
        return [
            {
                title: 'Beranda Mentor',
                shortTitle: 'Beranda',
                href: '/dashboard',
                icon: LayoutGrid,
            },
            {
                title: 'Absensi Mentor',
                shortTitle: 'Absen Saya',
                href: '/mentor-attendance',
                icon: MapPinCheckInside,
            },
            {
                title: 'Absensi Murid',
                shortTitle: 'Absen Murid',
                href: '/attendance',
                icon: ClipboardCheck,
            },
            {
                title: 'Jadwal Kelas Saya',
                shortTitle: 'Kelas',
                href: '/classes',
                icon: CalendarDays,
            },
            {
                title: 'Input Nilai Murid',
                shortTitle: 'Nilai',
                href: '/grades',
                icon: Award,
            },
            {
                title: 'Pengajuan Izin',
                shortTitle: 'Izin',
                href: '/mentor/izin',
                icon: FileClock,
            },
            {
                title: 'Pengajuan Cuti',
                shortTitle: 'Cuti',
                href: '/mentor/cuti',
                icon: CalendarOff,
            },
            {
                title: 'Ganti Jadwal',
                shortTitle: 'Ganti Jadwal',
                href: '/mentor/ganti-jadwal',
                icon: CalendarClock,
            },
        ];
    }

    return [
        {
            title: 'Beranda Murid',
            shortTitle: 'Beranda',
            href: '/dashboard',
            icon: LayoutGrid,
        },
        {
            title: 'Tagihan SPP',
            shortTitle: 'SPP',
            href: '/student/invoices',
            icon: Wallet,
        },
        {
            title: 'Riwayat Kehadiran',
            shortTitle: 'Hadir',
            href: '/attendance',
            icon: ClipboardCheck,
        },
        {
            title: 'Daftar Nilai',
            shortTitle: 'Nilai',
            href: '/grades',
            icon: Award,
        },
        {
            title: 'Pindah Kelas / Jadwal',
            shortTitle: 'Jadwal',
            href: '/schedule-requests',
            icon: CalendarClock,
        },
        {
            title: 'Ulasan Mentor',
            shortTitle: 'Ulasan',
            href: '/evaluations',
            icon: MessageSquareText,
        },
    ];
}

export function AppSidebar() {
    const { auth, pendingBadges } = usePage<{
        auth: Auth;
        pendingBadges?: { payments?: number; scheduleRequests?: number };
    }>().props;
    const { isCurrentUrl } = useCurrentUrl();
    const getInitials = useInitials();

    const user = auth?.user;
    const items = getRoleMenuItems(user?.role, pendingBadges);
    const identitySubtext = auth?.identityCode
        ? user?.role === 'student'
            ? auth.identityCode
            : `${auth.identityCode} • ${roleLabel(user?.role)}`
        : roleLabel(user?.role);

    return (
        <Sidebar collapsible="icon" variant="floating">
            {/* TOP USER PROFILE HEADER (Sesuai Lo-Fi: Avatar Bulat + Nama + ID/Role di Bagian Atas) */}
            <SidebarHeader className="px-3.5 pt-4 pb-3 group-data-[collapsible=icon]:px-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            size="lg"
                            asChild
                            tooltip={{
                                children: user
                                    ? `${user.name} (${identitySubtext})`
                                    : 'Profil Rubelia',
                            }}
                            className="h-auto rounded-2xl p-2 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-12! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! hover:bg-[#1E293B]"
                        >
                            <Link href="/dashboard" prefetch>
                                <Avatar className="size-11 shrink-0 overflow-hidden rounded-full border-2 border-[#E2A829] bg-white shadow-xs group-data-[collapsible=icon]:size-10">
                                    <AvatarImage
                                        src={user?.avatar}
                                        alt={user?.name ?? 'User'}
                                    />
                                    <AvatarFallback className="rounded-full bg-white font-display text-sm font-bold text-[#0F172A]">
                                        {getInitials(user?.name ?? 'R')}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="ml-1 grid min-w-0 flex-1 text-left leading-snug group-data-[collapsible=icon]:hidden">
                                    <span className="truncate font-display text-sm font-bold text-white">
                                        {user?.name ?? 'Rubelia'}
                                    </span>
                                    <span className="truncate font-mono text-[11px] font-medium text-slate-400">
                                        {identitySubtext}
                                    </span>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* MIDDLE ROLE NAVIGATION ITEMS */}
            <SidebarContent className="py-2">
                <SidebarGroup className="px-3 py-0 group-data-[collapsible=icon]:px-2">
                    <SidebarMenu className="gap-1.5">
                        {items.map((item) => {
                            const active = isCurrentUrl(item.href);
                            const hasBadge = Boolean(
                                item.badge && item.badge > 0,
                            );
                            return (
                                <SidebarMenuItem key={item.href}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={active}
                                        tooltip={{ children: item.title }}
                                        className={
                                            active
                                                ? 'h-11 rounded-2xl bg-[#E2A829]! px-3.5 font-semibold text-[#0F172A]! shadow-xs group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-11! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! hover:bg-[#CA8A04]! hover:text-[#0F172A]!'
                                                : 'h-11 rounded-2xl px-3.5 text-slate-300 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-11! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! hover:bg-[#1E293B] hover:text-white'
                                        }
                                    >
                                        <Link href={item.href} prefetch>
                                            <item.icon
                                                className={
                                                    active
                                                        ? 'size-[18px] shrink-0 text-[#0F172A]'
                                                        : 'size-[18px] shrink-0 text-slate-300'
                                                }
                                            />
                                            <span className="truncate group-data-[collapsible=icon]:hidden">
                                                {item.title}
                                            </span>
                                        </Link>
                                    </SidebarMenuButton>

                                    {hasBadge && (
                                        <>
                                            <SidebarMenuBadge className="top-2.5 right-2.5 rounded-full bg-[#FFF1F2] px-2 font-mono text-[11px] font-bold text-[#BE123C]">
                                                {item.badge}
                                            </SidebarMenuBadge>
                                            <span className="pointer-events-none absolute top-2 right-2.5 hidden size-2 rounded-full bg-[#E11D48] ring-2 ring-[#0F172A] group-data-[collapsible=icon]:block" />
                                        </>
                                    )}
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            {/* BOTTOM DIVIDER + SETTING (Sesuai Lo-Fi: Garis Kuning di Dalam Sidebar) */}
            <div
                role="separator"
                aria-orientation="horizontal"
                className="px-4 group-data-[collapsible=icon]:px-3"
            >
                <div className="h-[1.5px] w-full rounded-full bg-[#E2A829]" />
            </div>

            <SidebarFooter className="px-3 py-3 group-data-[collapsible=icon]:px-2">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
