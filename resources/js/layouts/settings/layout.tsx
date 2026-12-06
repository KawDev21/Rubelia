import { Link, router } from '@inertiajs/react';
import { ArrowLeft, KeyRound, UserCircle2 } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { Button } from '@/components/ui/button';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { NavItem } from '@/types';

const sidebarNavItems: NavItem[] = [
    {
        title: 'Profil Akun',
        href: edit(),
        icon: UserCircle2,
    },
    {
        title: 'Password & Keamanan',
        href: editSecurity(),
        icon: KeyRound,
    },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    const handleMobileBack = () => {
        if (typeof window !== 'undefined' && window.history.length > 1) {
            window.history.back();
            return;
        }
        router.visit('/dashboard');
    };

    return (
        <div className="space-y-5 sm:space-y-6">
            {/* Tombol Kembali khusus tampilan HP */}
            <div className="md:hidden">
                <Button
                    type="button"
                    variant="outline"
                    onClick={handleMobileBack}
                    className="h-11 gap-2 rounded-xl border-[#CBD5E1] bg-white px-4 text-sm font-semibold text-[#0F172A] shadow-2xs active:scale-[0.98]"
                >
                    <ArrowLeft className="size-4 text-[#0F172A]" />
                    <span>Kembali</span>
                </Button>
            </div>

            <div>
                <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                    Pengaturan Akun & Keamanan
                </h1>
                <p className="mt-1 text-sm text-[#475569]">
                    Kelola detail biodata profil, foto akun, serta pengaturan
                    password keamanan Anda.
                </p>
            </div>

            <div className="grid items-start gap-5 lg:grid-cols-[240px_1fr] lg:gap-6">
                <aside className="rounded-2xl border border-[#E2E8F0] bg-white p-2 shadow-[0_12px_28px_-16px_rgba(15,23,42,0.06)] lg:sticky lg:top-24">
                    <nav
                        className="grid grid-cols-2 gap-1.5 lg:grid-cols-1"
                        aria-label="Menu Pengaturan Akun"
                    >
                        {sidebarNavItems.map((item, index) => {
                            const active = isCurrentOrParentUrl(item.href);
                            return (
                                <Link
                                    key={`${toUrl(item.href)}-${index}`}
                                    href={item.href}
                                    className={cn(
                                        'flex min-h-11 items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors sm:text-sm lg:justify-start',
                                        active
                                            ? 'bg-[#0F172A] text-[#E2A829]'
                                            : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]',
                                    )}
                                >
                                    {item.icon && (
                                        <item.icon className="size-4 shrink-0" />
                                    )}
                                    <span className="truncate">
                                        {item.title}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                <div className="min-w-0">{children}</div>
            </div>
        </div>
    );
}
