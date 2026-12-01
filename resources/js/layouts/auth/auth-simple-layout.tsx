import { Link } from '@inertiajs/react';
import { CalendarCheck2, MapPinCheckInside, ShieldCheck } from 'lucide-react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-[100dvh] flex-col bg-[#F8FAFC] lg:grid lg:grid-cols-[46%_54%]">
            <aside className="shrink-0 bg-[#0F172A] px-5 py-5 text-[#F8FAFC] sm:px-8 sm:py-6 lg:flex lg:flex-col lg:justify-between lg:p-12">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <Link
                        href={home()}
                        className="inline-flex w-fit items-center rounded-2xl bg-white px-3.5 py-2 shadow-sm transition-opacity hover:opacity-95"
                    >
                        <img
                            src="/images/rubelia-logo.png"
                            alt="Rubelia Bimbingan Belajar"
                            className="h-9 w-auto object-contain sm:h-10"
                        />
                    </Link>

                    <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-[#FECDD3]/25 bg-[#FFF1F2]/10 px-3 py-1 font-mono text-[11px] font-medium text-[#FECDD3]">
                        Bimba / SD / SMP / SMA-SMK
                    </span>
                </div>

                <div className="my-10 hidden space-y-6 lg:block">
                    <div className="space-y-3">
                        <p className="inline-block rounded-md bg-[#E2A829]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#E2A829]">
                            PORTAL AKADEMIK & KEUANGAN
                        </p>
                        <h2 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] leading-[1.15] font-bold tracking-tight text-white">
                            Pantau jadwal sesi, kehadiran GPS, nilai, dan SPP
                            dalam satu pintu.
                        </h2>
                        <p className="max-w-[50ch] text-sm leading-relaxed text-slate-300">
                            Dirancang bersih dan mudah dipahami bagi Wali Murid,
                            Mentor, Admin, maupun Owner di layar HP hingga
                            desktop.
                        </p>
                    </div>

                    <div className="grid gap-3 pt-2 text-xs text-slate-300">
                        <div className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-[#1E293B]/75 p-4">
                            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[#E2A829]" />
                            <div className="space-y-1">
                                <p className="font-semibold text-white">
                                    Format Email Login Resmi
                                </p>
                                <p className="leading-relaxed text-slate-300">
                                    Murid/Wali:{' '}
                                    <span className="font-mono text-[#FEF9C3]">
                                        R26110001@rubelia.com
                                    </span>
                                    <br />
                                    Mentor:{' '}
                                    <span className="font-mono text-[#FEF9C3]">
                                        nama@mentor.rubelia.com
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex items-start gap-2.5 rounded-2xl border border-slate-800 bg-[#1E293B]/55 p-3.5">
                                <MapPinCheckInside className="mt-0.5 size-4 shrink-0 text-[#E2A829]" />
                                <span className="leading-relaxed">
                                    Presensi GPS terverifikasi & info WA
                                    otomatis ke Wali Murid
                                </span>
                            </div>
                            <div className="flex items-start gap-2.5 rounded-2xl border border-slate-800 bg-[#1E293B]/55 p-3.5">
                                <CalendarCheck2 className="mt-0.5 size-4 shrink-0 text-[#E2A829]" />
                                <span className="leading-relaxed">
                                    Tagihan SPP transparan tiap tanggal 28 &
                                    kuitansi PDF
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <p className="hidden text-xs text-slate-400 lg:block">
                    Bimbingan Belajar Rubelia — Akses khusus akun terdaftar
                </p>
            </aside>

            <main className="flex flex-1 items-start justify-center px-4 py-6 sm:items-center sm:p-8 lg:p-12">
                <div className="w-full max-w-[440px] rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.06)] sm:rounded-3xl sm:p-8">
                    <div className="mb-6 space-y-1.5">
                        <h1 className="font-display text-[clamp(1.375rem,2.2vw,1.625rem)] font-bold tracking-tight text-[#0F172A]">
                            {title}
                        </h1>
                        <p className="text-sm leading-relaxed text-[#475569]">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </main>
        </div>
    );
}
