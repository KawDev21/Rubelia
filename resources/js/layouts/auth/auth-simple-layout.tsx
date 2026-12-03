import { Link } from '@inertiajs/react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[#0F172A] px-5 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6 sm:py-10">
            <main className="w-full max-w-[356px] rounded-[20px] bg-white px-5 py-6 shadow-[0_24px_56px_-14px_rgba(2,6,23,0.5)] sm:max-w-[416px] sm:rounded-[24px] sm:px-8 sm:py-8">
                <div className="mb-4 flex justify-center sm:mb-5">
                    <Link
                        href={home()}
                        className="inline-flex items-center justify-center transition-opacity hover:opacity-95"
                    >
                        <img
                            src="/images/rubelia-logo.png"
                            alt="Rubelia Bimbingan Belajar"
                            className="h-auto w-full max-w-[208px] object-contain sm:max-w-[280px]"
                        />
                    </Link>
                </div>

                <div className="mb-4 space-y-1 sm:mb-5 sm:space-y-1.5">
                    <h1 className="font-display text-[1.1875rem] leading-tight font-semibold tracking-tight text-[#0F172A] sm:text-[1.425rem]">
                        {title}
                    </h1>
                    <p className="text-[12.5px] leading-[1.5] text-[#475569] sm:text-[13px]">
                        {description}
                    </p>
                </div>

                {children}
            </main>
        </div>
    );
}
