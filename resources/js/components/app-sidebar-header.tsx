import { Link } from '@inertiajs/react';
import { PushNotificationToggle } from '@/components/push-notification-toggle';
import type { BreadcrumbItem as BreadcrumbItemType } from '@/types';

export function AppSidebarHeader({
    breadcrumbs = [],
}: {
    breadcrumbs?: BreadcrumbItemType[];
}) {
    const activeCrumb =
        breadcrumbs.length > 0 ? breadcrumbs[breadcrumbs.length - 1] : null;

    return (
        <header className="sticky top-0 z-20 shrink-0 border-b border-[#E2E8F0] bg-white/95 px-4 backdrop-blur-xs md:top-4 md:mx-auto md:mt-4 md:w-full md:max-w-[1360px] md:border-b-0 md:bg-transparent md:px-6 md:backdrop-blur-none">
            <div className="flex h-15 items-center justify-between gap-3 md:h-16 md:rounded-2xl md:border md:border-[#E2E8F0] md:bg-white/95 md:px-5 md:shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)] md:backdrop-blur-xs">
                <div className="flex min-w-0 items-center gap-3.5">
                    <Link
                        href="/dashboard"
                        prefetch
                        className="inline-flex shrink-0 items-center py-1 transition-opacity hover:opacity-90"
                    >
                        <img
                            src="/images/rubelia-logo.png"
                            alt="Rubelia Bimbingan Belajar"
                            className="h-9 w-auto object-contain sm:h-10"
                        />
                    </Link>

                    {activeCrumb?.title && (
                        <>
                            <span
                                aria-hidden="true"
                                className="hidden h-5 w-px bg-[#E2E8F0] sm:block"
                            />
                            <span className="hidden truncate text-xs font-semibold text-[#64748B] sm:block">
                                {activeCrumb.title}
                            </span>
                        </>
                    )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <PushNotificationToggle />
                </div>
            </div>
        </header>
    );
}
