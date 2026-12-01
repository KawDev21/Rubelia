import { usePage } from '@inertiajs/react';
import { UserCog } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from '@/components/ui/sidebar';
import { UserMenuContent } from '@/components/user-menu-content';
import { useIsMobile } from '@/hooks/use-mobile';

export function NavUser() {
    const { auth } = usePage().props;
    const { state } = useSidebar();
    const isMobile = useIsMobile();

    if (!auth.user) {
        return null;
    }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            size="lg"
                            tooltip={{ children: 'Setting & Akun' }}
                            className="h-11 rounded-2xl px-3 text-slate-200 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:size-11! group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0! hover:bg-[#1E293B] hover:text-white data-[state=open]:bg-[#1E293B] data-[state=open]:text-white"
                            data-test="sidebar-menu-button"
                        >
                            <UserCog className="size-5 shrink-0 text-[#E2A829]" />
                            <span className="truncate text-sm font-semibold group-data-[collapsible=icon]:hidden">
                                Setting
                            </span>
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                        className="w-60 rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-[0_16px_36px_-12px_rgba(15,23,42,0.18)]"
                        align="start"
                        side={
                            isMobile
                                ? 'top'
                                : state === 'collapsed'
                                  ? 'right'
                                  : 'top'
                        }
                        sideOffset={10}
                    >
                        <UserMenuContent user={auth.user} />
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
