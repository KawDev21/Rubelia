import { Head, Link, usePage } from '@inertiajs/react';
import {
    AlertCircle,
    ArrowRight,
    BellRing,
    CalendarCheck,
    CheckCircle2,
    ClipboardCheck,
    Clock,
    DoorOpen,
    FileClock,
    GraduationCap,
    HeartPulse,
    MapPinCheckInside,
    MessageSquareText,
    UserPlus,
    Users,
    Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRupiah, levelBadgeClass, roleLabel } from '@/lib/rubelia';
import type { Auth } from '@/types';

type BroadcastItem = {
    id: number;
    title: string;
    body: string;
    created_at: string;
};

type StudentScheduleRow = {
    subject: string;
    subtitle: string;
    day: string;
    time: string;
    session_number: number;
    mentor_name: string;
    room: string;
    is_today: boolean;
    is_temporary: boolean;
};

type DashboardProps = {
    roleView: 'master' | 'admin' | 'mentor' | 'student';
    todayLabel: string;
    broadcasts: BroadcastItem[];
    staffStats?: {
        activeStudents: number;
        activeMentors: number;
        activeClasses: number;
        unpaidInvoices: number;
        pendingPayments: number;
        pendingRequests: number;
        monthIncome: number;
        monthExpense: number;
        levels: {
            id: number;
            name: string;
            slug: string;
            monthly_fee: number;
            active_students_count: number;
        }[];
        todayClasses: {
            id: number;
            name: string;
            level: string;
            level_slug: string;
            session_number: number;
            start_time: string;
            end_time: string;
            mentor_name: string;
            students_count: number;
            quota: number;
            checked_in: boolean;
            taught_by?: string | null;
            late_minutes: number;
        }[];
    };
    mentorStats?: {
        validSessionsMonth: number;
        lateSessionsMonth: number;
        estimatedFeeMonth: number;
        feePerSession: number;
        todayClasses: {
            id: number;
            name: string;
            level: string;
            session_number: number;
            start_time: string;
            end_time: string;
            students_count: number;
            is_substitute: boolean;
            checked_in: boolean;
        }[];
    };
    studentStats?: {
        studentCode?: string | null;
        guardianName?: string | null;
        levelName?: string | null;
        levelSlug?: string | null;
        activeClass?: {
            name: string;
            days: string[];
            session_number: number;
            start_time: string;
            end_time: string;
            room?: string;
            mentor_name: string;
        } | null;
        scheduleRows?: StudentScheduleRow[];
        unpaidCount: number;
        unpaidTotal: number;
        pendingVerificationCount: number;
        attendance: {
            hadir: number;
            sakit: number;
            izin: number;
            alpha: number;
        };
        recentGrades: {
            id: number;
            subject_topic: string;
            graded_at: string;
            score: number;
            notes?: string | null;
        }[];
        canEvaluateMentor: boolean;
        evaluationYear: number;
    };
};

function mentorInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

export default function Dashboard({
    roleView,
    todayLabel,
    broadcasts,
    staffStats,
    mentorStats,
    studentStats,
}: DashboardProps) {
    const { auth } = usePage<{ auth: Auth }>().props;

    if (roleView === 'student' && studentStats) {
        const totalSessions =
            studentStats.attendance.hadir +
            studentStats.attendance.sakit +
            studentStats.attendance.izin +
            studentStats.attendance.alpha;

        const hadirRate =
            totalSessions > 0
                ? `${Math.round((studentStats.attendance.hadir / totalSessions) * 100)}%`
                : 'Siap mulai';

        const scheduleRows = studentStats.scheduleRows ?? [];

        const attendanceCards = [
            {
                key: 'hadir',
                label: 'Hadir',
                count: studentStats.attendance.hadir,
                caption:
                    totalSessions > 0
                        ? `${hadirRate} kehadiran`
                        : 'Pertemuan diikuti',
                icon: CheckCircle2,
                iconBox: 'bg-[#ECFDF5] text-[#047857] border-emerald-200/80',
                accentBar: 'bg-[#047857]',
                valueColor: 'text-[#0F172A]',
            },
            {
                key: 'sakit',
                label: 'Sakit',
                count: studentStats.attendance.sakit,
                caption: 'Keterangan kesehatan',
                icon: HeartPulse,
                iconBox: 'bg-[#F1F5F9] text-[#334155] border-[#CBD5E1]',
                accentBar: 'bg-[#475569]',
                valueColor: 'text-[#0F172A]',
            },
            {
                key: 'izin',
                label: 'Izin',
                count: studentStats.attendance.izin,
                caption: 'Konfirmasi wali murid',
                icon: FileClock,
                iconBox: 'bg-[#FFFBEB] text-[#B45309] border-amber-200/80',
                accentBar: 'bg-[#D97706]',
                valueColor: 'text-[#0F172A]',
            },
            {
                key: 'alpha',
                label: 'Alpha',
                count: studentStats.attendance.alpha,
                caption: 'Tanpa keterangan',
                icon: AlertCircle,
                iconBox: 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]',
                accentBar: 'bg-[#BE123C]',
                valueColor:
                    studentStats.attendance.alpha > 0
                        ? 'text-[#BE123C]'
                        : 'text-[#0F172A]',
            },
        ] as const;

        return (
            <>
                <Head title="Beranda Murid — Rubelia" />

                <div className="space-y-6">
                    {/* 1. HERO WELCOME BANNER (Hi-Fi Asymmetric Split — Zero Text/Visual Overlap) */}
                    <section className="overflow-hidden rounded-3xl border border-[#1E293B] bg-[#0F172A] shadow-[0_20px_40px_-15px_rgba(15,23,42,0.16)]">
                        <div className="grid items-stretch lg:grid-cols-[1.35fr_1fr]">
                            <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
                                <div className="space-y-3">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-lg bg-[#E2A829] px-2.5 py-1 font-mono text-xs font-bold text-[#0F172A]">
                                            ID {studentStats.studentCode ?? '-'}
                                        </span>
                                        {studentStats.levelName && (
                                            <span
                                                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${levelBadgeClass(studentStats.levelSlug)}`}
                                            >
                                                Jenjang {studentStats.levelName}
                                            </span>
                                        )}
                                        <span className="font-mono text-xs text-slate-400">
                                            {todayLabel}
                                        </span>
                                    </div>

                                    <div className="pt-1">
                                        <p className="text-sm font-medium text-slate-300 sm:text-base">
                                            Selamat Datang,
                                        </p>
                                        <h1 className="mt-1 font-display text-[clamp(1.625rem,3vw,2.35rem)] leading-[1.12] font-bold tracking-tight text-white">
                                            {auth.user.name}
                                        </h1>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2.5 border-t border-slate-800/90 pt-4">
                                    {studentStats.unpaidCount > 0 ? (
                                        <Link
                                            href="/student/invoices"
                                            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#E2A829] px-3.5 py-2 text-xs font-bold text-[#0F172A] transition-colors hover:bg-[#CA8A04]"
                                        >
                                            <Wallet className="size-3.5 shrink-0" />
                                            <span>
                                                {studentStats.unpaidCount}{' '}
                                                Tagihan SPP (
                                                <span className="font-mono">
                                                    {formatRupiah(
                                                        studentStats.unpaidTotal,
                                                    )}
                                                </span>
                                                )
                                            </span>
                                            <ArrowRight className="size-3.5" />
                                        </Link>
                                    ) : (
                                        <Link
                                            href="/student/invoices"
                                            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
                                        >
                                            <CheckCircle2 className="size-3.5 shrink-0" />
                                            <span>SPP Terkini Lunas</span>
                                        </Link>
                                    )}

                                    {studentStats.canEvaluateMentor && (
                                        <Link
                                            href="/evaluations"
                                            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#FECDD3]/30 bg-[#FFF1F2]/10 px-3.5 py-2 text-xs font-semibold text-[#FECDD3] transition-colors hover:bg-[#FFF1F2]/20"
                                        >
                                            <MessageSquareText className="size-3.5 shrink-0" />
                                            <span>
                                                Isi Ulasan Mentor{' '}
                                                {studentStats.evaluationYear}
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {/* Dedicated Right Architectural Visual Zone (Rubelia Study Hall Illustration) */}
                            <div className="relative hidden flex-col justify-between overflow-hidden border-l border-slate-800/80 bg-[#1E293B] p-6 md:flex lg:p-7">
                                <svg
                                    aria-hidden="true"
                                    viewBox="0 0 420 220"
                                    className="h-36 w-full rounded-2xl border border-slate-700/70 bg-[#0F172A]"
                                >
                                    <rect
                                        x="0"
                                        y="0"
                                        width="420"
                                        height="220"
                                        fill="#0F172A"
                                    />
                                    <rect
                                        x="0"
                                        y="176"
                                        width="420"
                                        height="44"
                                        fill="#1E293B"
                                    />
                                    {/* Rubelia Building Facade */}
                                    <rect
                                        x="44"
                                        y="36"
                                        width="228"
                                        height="140"
                                        rx="10"
                                        fill="#F8FAFC"
                                    />
                                    <rect
                                        x="38"
                                        y="28"
                                        width="240"
                                        height="18"
                                        rx="5"
                                        fill="#E2A829"
                                    />
                                    {/* Signboard */}
                                    <rect
                                        x="64"
                                        y="56"
                                        width="116"
                                        height="32"
                                        rx="6"
                                        fill="#FEF9C3"
                                        stroke="#E2A829"
                                        strokeWidth="2"
                                    />
                                    <rect
                                        x="74"
                                        y="65"
                                        width="64"
                                        height="6"
                                        rx="3"
                                        fill="#0F172A"
                                    />
                                    <rect
                                        x="74"
                                        y="75"
                                        width="90"
                                        height="4"
                                        rx="2"
                                        fill="#64748B"
                                    />
                                    {/* Classroom Windows & Entrance */}
                                    <rect
                                        x="64"
                                        y="102"
                                        width="52"
                                        height="44"
                                        rx="6"
                                        fill="#E2E8F0"
                                    />
                                    <rect
                                        x="128"
                                        y="102"
                                        width="52"
                                        height="44"
                                        rx="6"
                                        fill="#FFF1F2"
                                    />
                                    <rect
                                        x="200"
                                        y="84"
                                        width="52"
                                        height="92"
                                        rx="6"
                                        fill="#0F172A"
                                    />
                                    <rect
                                        x="208"
                                        y="92"
                                        width="36"
                                        height="76"
                                        rx="4"
                                        fill="#334155"
                                    />
                                    <circle
                                        cx="238"
                                        cy="132"
                                        r="3"
                                        fill="#E2A829"
                                    />
                                    {/* Courtyard Accent */}
                                    <rect
                                        x="294"
                                        y="66"
                                        width="88"
                                        height="110"
                                        rx="10"
                                        fill="#1E293B"
                                        stroke="#334155"
                                        strokeWidth="2"
                                    />
                                    <circle
                                        cx="338"
                                        cy="104"
                                        r="20"
                                        fill="#E2A829"
                                        fillOpacity="0.2"
                                    />
                                    <circle
                                        cx="338"
                                        cy="104"
                                        r="9"
                                        fill="#E2A829"
                                    />
                                    <rect
                                        x="312"
                                        y="138"
                                        width="52"
                                        height="6"
                                        rx="3"
                                        fill="#94A3B8"
                                    />
                                    <rect
                                        x="320"
                                        y="150"
                                        width="36"
                                        height="5"
                                        rx="2.5"
                                        fill="#64748B"
                                    />
                                </svg>

                                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-700/70 bg-[#0F172A]/80 px-3.5 py-2.5">
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#E2A829]/15 text-[#E2A829]">
                                            <GraduationCap className="size-4" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-white">
                                                {studentStats.activeClass
                                                    ?.name ??
                                                    'Bimbingan Belajar Rubelia'}
                                            </p>
                                            <p className="truncate text-[11px] text-slate-400">
                                                Wali:{' '}
                                                {studentStats.guardianName ??
                                                    '-'}
                                            </p>
                                        </div>
                                    </div>
                                    {studentStats.activeClass?.room && (
                                        <span className="shrink-0 rounded-md bg-[#FEF9C3] px-2 py-0.5 font-mono text-[11px] font-bold text-[#0F172A]">
                                            {studentStats.activeClass.room}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>

                    {broadcasts.length > 0 && (
                        <section className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] p-4 sm:p-5">
                            <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#BE123C] uppercase">
                                <BellRing className="size-4 shrink-0" />
                                <span>Pengumuman Rubelia Terbaru</span>
                            </div>
                            <div className="mt-3 grid gap-3 md:grid-cols-2">
                                {broadcasts.map((b) => (
                                    <div
                                        key={b.id}
                                        className="rounded-xl border border-[#FECDD3]/80 bg-white p-4"
                                    >
                                        <p className="font-semibold text-[#0F172A]">
                                            {b.title}
                                        </p>
                                        <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                                            {b.body}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* 2. EMPAT KARTU KEHADIRAN (Hadir, Sakit, Izin, Alpha — Sesuai Lo-Fi) */}
                    <section aria-label="Ringkasan Kehadiran Murid">
                        <div className="grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4">
                            {attendanceCards.map((card) => (
                                <Link
                                    key={card.key}
                                    href="/attendance"
                                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.06)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] sm:rounded-3xl sm:p-6"
                                >
                                    <span
                                        className={`absolute inset-x-0 top-0 h-1 ${card.accentBar}`}
                                    />

                                    <div className="flex items-center justify-between gap-2">
                                        <span className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                                            {card.label}
                                        </span>
                                        <div
                                            className={`flex size-9 shrink-0 items-center justify-center rounded-xl border ${card.iconBox}`}
                                        >
                                            <card.icon className="size-4" />
                                        </div>
                                    </div>

                                    <div className="mt-5">
                                        <p
                                            className={`font-mono text-3xl leading-none font-bold tabular-nums sm:text-4xl ${card.valueColor}`}
                                        >
                                            {card.count}
                                        </p>
                                        <p className="mt-2 text-xs font-medium text-[#64748B] group-hover:text-[#334155]">
                                            {card.caption}
                                        </p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* 3. TABEL JADWAL PEMBELAJARAN (NO | PEMBELAJARAN | WAKTU | MENTOR | RUANG — Sesuai Lo-Fi) */}
                    <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_16px_32px_-14px_rgba(15,23,42,0.05)] sm:rounded-3xl">
                        <div className="flex flex-col justify-between gap-3 border-b border-[#F1F5F9] px-5 py-4 sm:flex-row sm:items-center sm:px-7 sm:py-5">
                            <div>
                                <h2 className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                                    Jadwal Pembelajaran
                                </h2>
                                <p className="mt-0.5 text-xs text-[#64748B]">
                                    Daftar sesi bimbingan tatap muka mingguan di
                                    gedung Rubelia
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="h-11 rounded-xl text-xs font-semibold"
                                >
                                    <Link href="/grades">Lihat Nilai</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="sm"
                                    className="h-11 rounded-xl text-xs font-semibold"
                                >
                                    <Link href="/schedule-requests">
                                        Pindah Jadwal
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {scheduleRows.length === 0 ? (
                            <div className="px-6 py-12 text-center">
                                <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-[#F1F5F9] text-[#475569]">
                                    <CalendarCheck className="size-6" />
                                </div>
                                <p className="mt-3 font-display text-base font-bold text-[#0F172A]">
                                    Jadwal Kelas Belum Terdaftar
                                </p>
                                <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-[#64748B]">
                                    Silakan hubungi Admin Rubelia untuk
                                    penempatan jadwal sesi dan ruang belajar
                                    Anda.
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Mobile Collapse Cards (< 768px) */}
                                <div className="divide-y divide-[#F1F5F9] md:hidden">
                                    {scheduleRows.map((row, idx) => (
                                        <div
                                            key={`${row.day}-${idx}`}
                                            className={`space-y-2.5 p-4 ${
                                                row.is_today
                                                    ? 'bg-[#FEF9C3]/35'
                                                    : 'bg-white'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="font-mono text-xs font-bold text-[#64748B]">
                                                    #
                                                    {String(idx + 1).padStart(
                                                        2,
                                                        '0',
                                                    )}
                                                </span>
                                                <div className="flex items-center gap-1.5">
                                                    {row.is_today && (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-bold text-[#713F12]">
                                                            <span className="size-1.5 animate-pulse rounded-full bg-[#CA8A04]" />
                                                            Hari Ini
                                                        </span>
                                                    )}
                                                    <span className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#0F172A]">
                                                        <DoorOpen className="size-3 text-[#CA8A04]" />
                                                        {row.room}
                                                    </span>
                                                </div>
                                            </div>

                                            <div>
                                                <p className="font-display text-base font-bold text-[#0F172A]">
                                                    {row.subject}
                                                </p>
                                                <p className="text-xs text-[#64748B]">
                                                    {row.subtitle}
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F8FAFC] p-3 text-xs">
                                                <div>
                                                    <p className="text-[11px] text-[#64748B]">
                                                        Waktu
                                                    </p>
                                                    <p className="mt-0.5 font-semibold text-[#0F172A]">
                                                        {row.day}
                                                    </p>
                                                    <p className="font-mono text-[11px] text-[#475569]">
                                                        {row.time}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-[11px] text-[#64748B]">
                                                        Mentor
                                                    </p>
                                                    <p className="mt-0.5 font-semibold text-[#0F172A]">
                                                        {row.mentor_name}
                                                    </p>
                                                    <p className="font-mono text-[11px] text-[#475569]">
                                                        Sesi{' '}
                                                        {row.session_number}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Desktop & Tablet Hi-Fi Table (>= 768px) */}
                                <div className="hidden overflow-x-auto md:block">
                                    <table className="w-full text-left text-sm">
                                        <thead>
                                            <tr className="border-b border-[#E2E8F0] bg-[#F1F5F9]/85 text-xs font-bold tracking-wider text-[#334155] uppercase">
                                                <th className="w-16 px-6 py-4">
                                                    No
                                                </th>
                                                <th className="px-4 py-4">
                                                    Pembelajaran
                                                </th>
                                                <th className="px-4 py-4">
                                                    Waktu
                                                </th>
                                                <th className="px-4 py-4">
                                                    Mentor
                                                </th>
                                                <th className="px-6 py-4 text-right">
                                                    Ruang
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#F1F5F9]">
                                            {scheduleRows.map((row, idx) => (
                                                <tr
                                                    key={`${row.day}-${idx}`}
                                                    className={`transition-colors ${
                                                        row.is_today
                                                            ? 'bg-[#FEF9C3]/35 hover:bg-[#FEF9C3]/55'
                                                            : 'hover:bg-[#F8FAFC]'
                                                    }`}
                                                >
                                                    <td className="px-6 py-4 font-mono text-xs font-bold text-[#64748B]">
                                                        {String(
                                                            idx + 1,
                                                        ).padStart(2, '0')}
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <span className="font-semibold text-[#0F172A]">
                                                                {row.subject}
                                                            </span>
                                                            {row.is_today && (
                                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-bold text-[#713F12]">
                                                                    <span className="size-1.5 animate-pulse rounded-full bg-[#CA8A04]" />
                                                                    Hari Ini
                                                                </span>
                                                            )}
                                                            {row.is_temporary && (
                                                                <span className="rounded-md bg-[#FFF1F2] px-2 py-0.5 text-[11px] font-semibold text-[#BE123C]">
                                                                    Pengganti
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="mt-0.5 text-xs text-[#64748B]">
                                                            {row.subtitle}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <p className="font-semibold text-[#0F172A]">
                                                            {row.day}{' '}
                                                            <span className="font-mono text-xs font-normal text-[#64748B]">
                                                                (Sesi{' '}
                                                                {
                                                                    row.session_number
                                                                }
                                                                )
                                                            </span>
                                                        </p>
                                                        <p className="mt-0.5 font-mono text-xs text-[#475569]">
                                                            {row.time}
                                                        </p>
                                                    </td>
                                                    <td className="px-4 py-4">
                                                        <div className="inline-flex items-center gap-2.5">
                                                            <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] font-mono text-xs font-bold text-[#E2A829]">
                                                                {mentorInitials(
                                                                    row.mentor_name,
                                                                )}
                                                            </span>
                                                            <span className="font-medium text-[#0F172A]">
                                                                {
                                                                    row.mentor_name
                                                                }
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-semibold text-[#0F172A]">
                                                            <DoorOpen className="size-3.5 text-[#CA8A04]" />
                                                            {row.room}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </>
                        )}
                    </section>
                </div>
            </>
        );
    }

    return (
        <>
            <Head title="Dashboard Rubelia" />

            <div className="space-y-6">
                <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:flex-row lg:items-center">
                    <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-[#0F172A] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#E2A829]">
                                {roleLabel(auth.user.role)}
                            </span>
                            <span className="font-mono text-xs text-[#64748B]">
                                {todayLabel}
                            </span>
                        </div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Selamat datang, {auth.user.name}
                        </h1>
                        <p className="truncate text-sm text-[#475569]">
                            Login sebagai{' '}
                            <span className="font-mono font-medium text-[#0F172A]">
                                {auth.user.email}
                            </span>
                        </p>
                    </div>

                    {(roleView === 'master' || roleView === 'admin') && (
                        <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap">
                            <Button
                                asChild
                                className="h-11 w-full rounded-xl bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                            >
                                <Link href="/students?register=1">
                                    <UserPlus className="mr-1.5 size-4" />
                                    Daftar Murid Baru
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 w-full rounded-xl sm:w-auto"
                            >
                                <Link href="/finance">
                                    <Wallet className="mr-1.5 size-4" />
                                    Verifikasi SPP
                                </Link>
                            </Button>
                        </div>
                    )}

                    {roleView === 'mentor' && (
                        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                            <Button
                                asChild
                                className="h-11 rounded-xl bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                            >
                                <Link href="/mentor-attendance">
                                    <MapPinCheckInside className="mr-1.5 size-4" />
                                    Absen Hadir Mentor
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-xl"
                            >
                                <Link href="/attendance">
                                    <ClipboardCheck className="mr-1.5 size-4" />
                                    Absen Murid
                                </Link>
                            </Button>
                        </div>
                    )}
                </section>

                {broadcasts.length > 0 && (
                    <section className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#BE123C] uppercase">
                            <BellRing className="size-4 shrink-0" />
                            <span>Pengumuman Rubelia Terbaru</span>
                        </div>
                        <div className="mt-3 grid gap-3 md:grid-cols-2">
                            {broadcasts.map((b) => (
                                <div
                                    key={b.id}
                                    className="rounded-xl border border-[#FECDD3]/80 bg-white p-4"
                                >
                                    <p className="font-semibold text-[#0F172A]">
                                        {b.title}
                                    </p>
                                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                                        {b.body}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {staffStats && (
                    <>
                        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                                <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-[#64748B]">
                                    <span>TOTAL MURID AKTIF</span>
                                    <Users className="size-4 text-[#0F172A]" />
                                </div>
                                <p className="mt-2 font-mono text-3xl font-bold text-[#0F172A]">
                                    {staffStats.activeStudents}
                                </p>
                                <p className="mt-1 text-xs text-[#64748B]">
                                    Tersebar di {staffStats.activeClasses} kelas
                                    aktif ({staffStats.activeMentors} mentor)
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                                <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-[#64748B]">
                                    <span>VERIFIKASI PEMBAYARAN</span>
                                    <Wallet className="size-4 text-[#CA8A04]" />
                                </div>
                                <p className="mt-2 font-mono text-3xl font-bold text-[#0F172A]">
                                    {staffStats.pendingPayments}
                                </p>
                                <p className="mt-1 text-xs text-[#64748B]">
                                    Menunggu ACC ({staffStats.unpaidInvoices}{' '}
                                    tagihan belum dibayar)
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                                <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-[#64748B]">
                                    <span>PENGAJUAN JADWAL</span>
                                    <Clock className="size-4 text-[#BE123C]" />
                                </div>
                                <p className="mt-2 font-mono text-3xl font-bold text-[#0F172A]">
                                    {staffStats.pendingRequests}
                                </p>
                                <p className="mt-1 text-xs text-[#64748B]">
                                    Permintaan pindah kelas murid / izin mentor
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#0F172A] bg-[#0F172A] p-5 text-white">
                                <div className="flex items-center justify-between text-xs font-semibold tracking-wide text-slate-300">
                                    <span>KAS MASUK BULAN INI</span>
                                    <span className="rounded bg-[#E2A829] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0F172A]">
                                        AKTIF
                                    </span>
                                </div>
                                <p className="mt-2 font-mono text-2xl font-bold text-[#E2A829]">
                                    {formatRupiah(staffStats.monthIncome)}
                                </p>
                                <p className="mt-1 font-mono text-xs text-slate-300">
                                    Pengeluaran:{' '}
                                    {formatRupiah(staffStats.monthExpense)}
                                </p>
                            </div>
                        </section>

                        <section className="grid items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
                            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                                <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                    <div>
                                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                            Jadwal Sesi Kelas Hari Ini
                                        </h2>
                                        <p className="text-xs text-[#64748B]">
                                            Pantau keterlaksanaan sesi dan
                                            ketepatan waktu absen mentor
                                        </p>
                                    </div>
                                    <Link
                                        href="/mentor-attendance"
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] hover:underline"
                                    >
                                        Pantau Absen Mentor{' '}
                                        <ArrowRight className="size-3.5" />
                                    </Link>
                                </div>

                                {staffStats.todayClasses.length === 0 ? (
                                    <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center text-sm text-[#64748B]">
                                        Tidak ada kelas terjadwal pada hari ini.
                                    </div>
                                ) : (
                                    <div className="divide-y divide-[#F1F5F9]">
                                        {staffStats.todayClasses.map((cls) => (
                                            <div
                                                key={cls.id}
                                                className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                                            >
                                                <div className="min-w-0 space-y-1">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        <span
                                                            className={`rounded-md border px-2 py-0.5 text-xs font-semibold ${levelBadgeClass(cls.level_slug)}`}
                                                        >
                                                            {cls.level}
                                                        </span>
                                                        <span className="font-semibold text-[#0F172A]">
                                                            {cls.name}
                                                        </span>
                                                    </div>
                                                    <p className="text-xs leading-relaxed text-[#475569]">
                                                        Sesi{' '}
                                                        {cls.session_number} (
                                                        <span className="font-mono">
                                                            {cls.start_time}-
                                                            {cls.end_time}
                                                        </span>
                                                        ) • Mentor:{' '}
                                                        <strong>
                                                            {cls.mentor_name}
                                                        </strong>{' '}
                                                        • Kuota:{' '}
                                                        <span className="font-mono">
                                                            {cls.students_count}
                                                            /{cls.quota}
                                                        </span>
                                                    </p>
                                                </div>
                                                <div className="shrink-0">
                                                    {cls.checked_in ? (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold text-[#047857]">
                                                            <CheckCircle2 className="size-3.5" />
                                                            Hadir (
                                                            {cls.taught_by})
                                                            {cls.late_minutes >
                                                                0 &&
                                                                ` - Telat ${cls.late_minutes}m`}
                                                        </span>
                                                    ) : (
                                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-3 py-1 text-xs font-semibold text-[#B45309]">
                                                            <span className="size-2 animate-pulse rounded-full bg-[#D97706]" />
                                                            Belum Absen
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                    Sebaran Murid per Jenjang
                                </h2>
                                <p className="mt-0.5 mb-4 text-xs leading-relaxed text-[#64748B]">
                                    Tarif SPP bulanan ditagih otomatis setiap
                                    tanggal 28 (Sabtu 27 bila Minggu)
                                </p>
                                <div className="space-y-3">
                                    {staffStats.levels.map((lvl) => (
                                        <div
                                            key={lvl.id}
                                            className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                                        >
                                            <div>
                                                <span
                                                    className={`inline-block rounded-md border px-2 py-0.5 text-xs font-semibold ${levelBadgeClass(lvl.slug)}`}
                                                >
                                                    {lvl.name}
                                                </span>
                                                <p className="mt-1.5 font-mono text-xs text-[#475569]">
                                                    SPP:{' '}
                                                    {formatRupiah(
                                                        lvl.monthly_fee,
                                                    )}
                                                    /bln
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-mono text-xl font-bold text-[#0F172A]">
                                                    {lvl.active_students_count}
                                                </p>
                                                <p className="text-[11px] text-[#64748B]">
                                                    murid aktif
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </>
                )}

                {mentorStats && (
                    <section className="grid items-start gap-6 lg:grid-cols-[1.65fr_1fr]">
                        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                            <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                Sesi Mengajar Anda Hari Ini
                            </h2>
                            <p className="mt-0.5 mb-4 text-xs text-[#64748B]">
                                Lakukan absensi kehadiran mentor di titik
                                koordinat Rubelia pada setiap sesi, lalu isi
                                daftar hadir murid
                            </p>

                            {mentorStats.todayClasses.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center text-sm text-[#64748B]">
                                    Tidak ada jadwal sesi mengajar Anda hari
                                    ini.
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {mentorStats.todayClasses.map((cls) => (
                                        <div
                                            key={cls.id}
                                            className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] p-4 sm:flex-row sm:items-center"
                                        >
                                            <div className="min-w-0 space-y-1">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="rounded bg-[#0F172A] px-2 py-0.5 font-mono text-xs font-semibold text-[#E2A829]">
                                                        Sesi{' '}
                                                        {cls.session_number}
                                                    </span>
                                                    <span className="font-semibold text-[#0F172A]">
                                                        {cls.name}
                                                    </span>
                                                    {cls.is_substitute && (
                                                        <span className="rounded bg-[#FEF9C3] px-2 py-0.5 text-xs font-semibold text-[#713F12]">
                                                            Pengganti
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-[#475569]">
                                                    Jam{' '}
                                                    <span className="font-mono">
                                                        {cls.start_time} -{' '}
                                                        {cls.end_time}
                                                    </span>{' '}
                                                    • {cls.students_count} murid
                                                    terdaftar
                                                </p>
                                            </div>
                                            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    className={`h-11 rounded-xl ${
                                                        cls.checked_in
                                                            ? 'bg-[#ECFDF5] font-semibold text-[#047857] hover:bg-[#D1FAE5]'
                                                            : 'bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]'
                                                    }`}
                                                >
                                                    <Link href="/mentor-attendance">
                                                        <MapPinCheckInside className="mr-1.5 size-4" />
                                                        {cls.checked_in
                                                            ? 'Sesi Sudah Absen'
                                                            : `Absen Sesi ${cls.session_number}`}
                                                    </Link>
                                                </Button>
                                                <Button
                                                    asChild
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-11 rounded-xl"
                                                >
                                                    <Link
                                                        href={`/attendance?class_id=${cls.id}`}
                                                    >
                                                        <ClipboardCheck className="mr-1.5 size-4" />
                                                        Absen Murid
                                                    </Link>
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <div className="rounded-2xl border border-[#0F172A] bg-[#0F172A] p-5 text-white">
                                <p className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                                    ESTIMASI FEE MENGAJAR BULAN INI
                                </p>
                                <p className="mt-2 font-mono text-2xl font-bold text-[#E2A829]">
                                    {formatRupiah(
                                        mentorStats.estimatedFeeMonth,
                                    )}
                                </p>
                                <p className="mt-1 text-xs text-slate-300">
                                    {mentorStats.validSessionsMonth} sesi valid
                                    x {formatRupiah(mentorStats.feePerSession)}
                                    /sesi
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                                <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                                    CATATAN KETEPATAN WAKTU BULAN INI
                                </p>
                                <p className="mt-2 font-mono text-2xl font-bold text-[#0F172A]">
                                    {mentorStats.lateSessionsMonth} sesi
                                    terlambat
                                </p>
                                <div className="mt-4">
                                    <Button
                                        asChild
                                        variant="outline"
                                        className="h-11 w-full rounded-xl"
                                    >
                                        <Link href="/schedule-requests">
                                            Ajukan Izin / Ganti Jadwal
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}
