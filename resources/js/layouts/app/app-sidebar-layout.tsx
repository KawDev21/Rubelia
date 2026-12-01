import { Link, usePage } from '@inertiajs/react';
import { Menu } from 'lucide-react';
import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar, getRoleMenuItems } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { useSidebar } from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { AppLayoutProps, Auth } from '@/types';

function MobileBottomNav() {
    const { auth, pendingBadges } = usePage<{
        auth?: Auth;
        pendingBadges?: { payments?: number; scheduleRequests?: number };
    }>().props;
    const { isCurrentUrl } = useCurrentUrl();
    const { setOpenMobile } = useSidebar();

    const allItems = getRoleMenuItems(auth?.user?.role, pendingBadges);
    const primaryTabs = allItems.slice(0, 4);

    return (
        <nav
            aria-label="Navigasi Cepat HP"
            className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E8F0] bg-white/98 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xs md:hidden"
        >
            <div className="grid grid-cols-5">
                {primaryTabs.map((tab) => {
                    const active = isCurrentUrl(tab.href);
                    return (
                        <Link
                            key={tab.href}
                            href={tab.href}
                            className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold transition-colors ${
                                active ? 'text-[#0F172A]' : 'text-[#64748B]'
                            }`}
                        >
                            {active && (
                                <span className="absolute inset-x-3 top-0 h-[3px] rounded-b-full bg-[#E2A829]" />
                            )}
                            <tab.icon
                                className={`size-[18px] ${
                                    active ? 'text-[#CA8A04]' : 'text-[#64748B]'
                                }`}
                            />
                            <span className="max-w-full truncate">
                                {tab.shortTitle}
                            </span>
                        </Link>
                    );
                })}

                <button
                    type="button"
                    onClick={() => setOpenMobile(true)}
                    className="relative flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 text-[11px] font-semibold text-[#475569] active:bg-[#F8FAFC]"
                >
                    <Menu className="size-[18px] text-[#0F172A]" />
                    <span>Menu</span>
                </button>
            </div>
        </nav>
    );
}

export default function AppSidebarLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    return (
        <AppShell variant="sidebar">
            <AppSidebar />
            <AppContent
                variant="sidebar"
                className="min-h-[100dvh] min-w-0 overflow-x-clip bg-[#F8FAFC] pb-24 md:pb-8"
            >
                <AppSidebarHeader breadcrumbs={breadcrumbs} />
                <div className="mx-auto w-full max-w-[1360px] px-4 py-4 sm:px-6 md:pt-4 md:pb-4">
                    {children}
                </div>
            </AppContent>
            <MobileBottomNav />
        </AppShell>
    );
}
