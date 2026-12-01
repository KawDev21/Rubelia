import { Link, router } from '@inertiajs/react';
import { KeyRound, LogOut, Settings2, UserCircle2 } from 'lucide-react';
import { PushNotificationToggle } from '@/components/push-notification-toggle';
import {
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { UserInfo } from '@/components/user-info';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { roleLabel } from '@/lib/rubelia';
import { logout } from '@/routes';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import type { User } from '@/types';

type Props = {
    user: User;
};

export function UserMenuContent({ user }: Props) {
    const cleanup = useMobileNavigation();

    const handleLogout = () => {
        cleanup();
        router.flushAll();
    };

    return (
        <>
            <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2.5 px-2 py-2 text-left text-sm">
                    <UserInfo user={user} showEmail={true} />
                </div>
                <div className="px-2 pb-1.5">
                    <span className="inline-block rounded-md bg-[#0F172A] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#E2A829]">
                        {roleLabel(user.role)}
                    </span>
                </div>
            </DropdownMenuLabel>

            <DropdownMenuSeparator />

            <div className="px-1.5 py-1">
                <PushNotificationToggle />
            </div>

            <DropdownMenuSeparator />

            <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                    <Link
                        className="flex w-full cursor-pointer items-center"
                        href={edit()}
                        prefetch
                        onClick={cleanup}
                    >
                        <UserCircle2 className="mr-2 size-4 text-[#475569]" />
                        Profil Akun
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                    <Link
                        className="flex w-full cursor-pointer items-center"
                        href={editSecurity()}
                        prefetch
                        onClick={cleanup}
                    >
                        <KeyRound className="mr-2 size-4 text-[#475569]" />
                        Ubah Password & Keamanan
                    </Link>
                </DropdownMenuItem>
                {user.role === 'master' && (
                    <DropdownMenuItem asChild>
                        <Link
                            className="flex w-full cursor-pointer items-center"
                            href="/system-settings"
                            prefetch
                            onClick={cleanup}
                        >
                            <Settings2 className="mr-2 size-4 text-[#475569]" />
                            Pengaturan Sistem Rubelia
                        </Link>
                    </DropdownMenuItem>
                )}
            </DropdownMenuGroup>

            <DropdownMenuSeparator />

            <DropdownMenuItem asChild>
                <Link
                    className="flex w-full cursor-pointer items-center font-semibold text-[#BE123C] focus:bg-[#FFF1F2] focus:text-[#BE123C]"
                    href={logout()}
                    as="button"
                    onClick={handleLogout}
                    data-test="logout-button"
                >
                    <LogOut className="mr-2 size-4 text-[#BE123C]" />
                    Keluar Akun
                </Link>
            </DropdownMenuItem>
        </>
    );
}
