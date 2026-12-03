import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    CalendarClock,
    CalendarOff,
    Check,
    FileClock,
    Send,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDateId, roleLabel } from '@/lib/rubelia';

type MentorCategory = 'izin' | 'cuti' | 'ganti_jadwal';

type MentorRequestRow = {
    id: number;
    category: MentorCategory;
    session_date: string;
    end_date?: string | null;
    reschedule_date?: string | null;
    reschedule_start_time?: string | null;
    reschedule_end_time?: string | null;
    reason: string;
    status: 'pending' | 'approved' | 'rejected';
    review_note?: string | null;
    mentor?: { id: number; name: string };
    study_class?: {
        name: string;
        session_number: number;
        start_time?: string;
        end_time?: string;
    };
    substitute?: { name: string; role: string } | null;
};

type Props = {
    roleView: 'master' | 'admin' | 'mentor' | 'student';
    studentContext?: {
        currentClass?: {
            id: number;
            name: string;
            days: string[];
            session_number: number;
            start_time: string;
            end_time: string;
        } | null;
        maxSwitchesPerYear: number;
        usedThisYear: number;
        remainingSwitches: number;
        availableClasses: {
            id: number;
            name: string;
            days: string[];
            session_number: number;
            start_time: string;
            end_time: string;
            mentor_name: string;
            remaining_quota: number;
        }[];
        requests: {
            id: number;
            type: 'permanent' | 'temporary';
            temporary_date?: string | null;
            reason: string;
            status: 'pending' | 'approved' | 'rejected';
            review_note?: string | null;
            from_class?: { name: string };
            to_class?: { name: string };
        }[];
    };
    mentorContext?: {
        activeCategory: MentorCategory;
        classes: {
            id: number;
            name: string;
            days: string[];
            session_number: number;
            start_time: string;
            end_time: string;
        }[];
        leaveRequests: MentorRequestRow[];
        substitutions: {
            id: number;
            category?: MentorCategory;
            session_date: string;
            end_date?: string | null;
            mentor?: { name: string };
            study_class?: {
                name: string;
                session_number: number;
                start_time: string;
                end_time: string;
            };
        }[];
    };
    staffContext?: {
        studentRequests: {
            id: number;
            type: 'permanent' | 'temporary';
            temporary_date?: string | null;
            reason: string;
            status: 'pending' | 'approved' | 'rejected';
            student?: {
                student_code: string;
                user?: { name: string };
                education_level?: { name: string };
            };
            from_class?: { name: string };
            to_class?: { name: string };
        }[];
        mentorRequests: MentorRequestRow[];
        substituteCandidates: { id: number; name: string; role: string }[];
    };
};

function categoryBadge(category?: MentorCategory) {
    if (category === 'cuti') {
        return (
            <span className="inline-flex items-center gap-1 rounded-md border border-[#FECDD3] bg-[#FFF1F2] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#BE123C] uppercase">
                <CalendarOff className="size-3" />
                Cuti
            </span>
        );
    }
    if (category === 'ganti_jadwal') {
        return (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#0F172A] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#E2A829] uppercase">
                <CalendarClock className="size-3" />
                Ganti Jadwal
            </span>
        );
    }
    return (
        <span className="inline-flex items-center gap-1 rounded-md border border-[#FDE68A] bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#B45309] uppercase">
            <FileClock className="size-3" />
            Izin
        </span>
    );
}

export default function ScheduleRequestsIndex({
    roleView,
    studentContext,
    mentorContext,
    staffContext,
}: Props) {
    const [subSelect, setSubSelect] = useState<Record<number, number | ''>>({});
    const [staffFilter, setStaffFilter] = useState<'all' | MentorCategory>(
        'all',
    );

    const activeCategory: MentorCategory =
        mentorContext?.activeCategory ?? 'izin';
    const firstClass = mentorContext?.classes[0];

    const studentForm = useForm({
        to_class_id:
            studentContext?.availableClasses[0]?.id ?? ('' as number | ''),
        type: 'permanent' as 'permanent' | 'temporary',
        temporary_date: '',
        reason: '',
    });

    const mentorForm = useForm({
        category: activeCategory as MentorCategory,
        study_class_id: (activeCategory === 'cuti'
            ? 'all'
            : (firstClass?.id ?? '')) as number | string,
        session_date: '',
        end_date: '',
        reschedule_date: '',
        reschedule_start_time: firstClass?.start_time ?? '16:00',
        reschedule_end_time: firstClass?.end_time ?? '17:30',
        reason: '',
    });

    useEffect(() => {
        if (!mentorContext) return;
        const defaultCls = mentorContext.classes[0];
        mentorForm.setData({
            category: activeCategory,
            study_class_id:
                activeCategory === 'cuti' ? 'all' : (defaultCls?.id ?? ''),
            session_date: '',
            end_date: '',
            reschedule_date: '',
            reschedule_start_time: defaultCls?.start_time ?? '16:00',
            reschedule_end_time: defaultCls?.end_time ?? '17:30',
            reason: '',
        });
    }, [activeCategory]);

    const statusBadge = (status: string) => {
        if (status === 'approved') {
            return (
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-xs font-semibold text-[#047857]">
                    Disetujui
                </span>
            );
        }
        if (status === 'rejected') {
            return (
                <span className="rounded-full bg-[#FFF1F2] px-2.5 py-0.5 text-xs font-semibold text-[#BE123C]">
                    Ditolak
                </span>
            );
        }
        return (
            <span className="rounded-full bg-[#FFFBEB] px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                Menunggu ACC
            </span>
        );
    };

    const mentorTitle =
        activeCategory === 'cuti'
            ? 'Pengajuan Cuti Mentor'
            : activeCategory === 'ganti_jadwal'
              ? 'Pengajuan Ganti Jadwal Mengajar'
              : 'Pengajuan Izin Mengajar';

    const mentorSubtitle =
        activeCategory === 'cuti'
            ? 'Ajukan masa cuti dalam rentang tanggal tertentu agar manajemen dapat menyiapkan pengajar pengganti.'
            : activeCategory === 'ganti_jadwal'
              ? 'Ajukan perubahan tanggal atau jam sesi mengajar apabila jadwal semula berhalangan.'
              : 'Ajukan izin ketidakhadiran 1 sesi mengajar agar kelas tetap berjalan bersama pengajar pengganti.';

    const filteredMentorHistory = (mentorContext?.leaveRequests ?? []).filter(
        (r) => (r.category ?? 'izin') === activeCategory,
    );

    const mentorCounts = {
        izin: (mentorContext?.leaveRequests ?? []).filter(
            (r) => (r.category ?? 'izin') === 'izin',
        ).length,
        cuti: (mentorContext?.leaveRequests ?? []).filter(
            (r) => r.category === 'cuti',
        ).length,
        ganti_jadwal: (mentorContext?.leaveRequests ?? []).filter(
            (r) => r.category === 'ganti_jadwal',
        ).length,
    };

    const staffCounts = {
        all: staffContext?.mentorRequests.length ?? 0,
        izin: (staffContext?.mentorRequests ?? []).filter(
            (r) => (r.category ?? 'izin') === 'izin',
        ).length,
        cuti: (staffContext?.mentorRequests ?? []).filter(
            (r) => r.category === 'cuti',
        ).length,
        ganti_jadwal: (staffContext?.mentorRequests ?? []).filter(
            (r) => r.category === 'ganti_jadwal',
        ).length,
    };

    const filteredStaffMentorRequests = (
        staffContext?.mentorRequests ?? []
    ).filter((r) =>
        staffFilter === 'all' ? true : (r.category ?? 'izin') === staffFilter,
    );

    return (
        <>
            <Head
                title={
                    roleView === 'mentor'
                        ? mentorTitle
                        : 'Pengajuan Jadwal & Cuti'
                }
            />

            <div className="space-y-6">
                <div>
                    <h1 className="font-display text-[clamp(1.375rem,2.3vw,1.75rem)] font-bold tracking-tight text-[#0F172A]">
                        {roleView === 'student'
                            ? 'Pengajuan Pindah Kelas / Ganti Jadwal Belajar'
                            : roleView === 'mentor'
                              ? mentorTitle
                              : 'Persetujuan Jadwal Murid & Izin / Cuti / Ganti Jadwal Mentor'}
                    </h1>
                    <p className="mt-1 text-sm text-[#475569]">
                        {roleView === 'mentor'
                            ? mentorSubtitle
                            : 'Semua pengajuan perubahan jadwal, izin, maupun cuti memerlukan persetujuan Owner (Master) atau Admin Rubelia.'}
                    </p>
                </div>

                {/* ==================== TAMPILAN MURID ==================== */}
                {studentContext && (
                    <div className="grid items-start gap-6 lg:grid-cols-[400px_1fr]">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                studentForm.post('/schedule-requests/student', {
                                    onSuccess: () =>
                                        studentForm.reset(
                                            'reason',
                                            'temporary_date',
                                        ),
                                });
                            }}
                            className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 lg:sticky lg:top-24"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                    Form Pengajuan
                                </h2>
                                <span className="rounded-lg bg-[#FEF9C3] px-2.5 py-1 font-mono text-xs font-bold text-[#0F172A]">
                                    Sisa Kuota Tahun Ini:{' '}
                                    {studentContext.remainingSwitches}/
                                    {studentContext.maxSwitchesPerYear}
                                </span>
                            </div>

                            <div className="rounded-xl bg-[#F8FAFC] p-3.5 text-xs text-[#475569]">
                                Kelas Saat Ini:{' '}
                                <strong className="text-[#0F172A]">
                                    {studentContext.currentClass?.name ??
                                        'Belum ada'}
                                </strong>
                            </div>

                            <div className="grid gap-1.5">
                                <Label>Jenis Perubahan Jadwal</Label>
                                <select
                                    value={studentForm.data.type}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            'type',
                                            e.target.value as
                                                | 'permanent'
                                                | 'temporary',
                                        )
                                    }
                                    className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                >
                                    <option value="permanent">
                                        Pindah Kelas Permanen
                                    </option>
                                    <option value="temporary">
                                        Ganti Jadwal Sementara (1 Pertemuan)
                                    </option>
                                </select>
                            </div>

                            {studentForm.data.type === 'temporary' && (
                                <div className="grid gap-1.5">
                                    <Label>Tanggal Pertemuan Pengganti</Label>
                                    <Input
                                        type="date"
                                        value={studentForm.data.temporary_date}
                                        onChange={(e) =>
                                            studentForm.setData(
                                                'temporary_date',
                                                e.target.value,
                                            )
                                        }
                                        required
                                        className="h-11 font-mono"
                                    />
                                    <InputError
                                        message={
                                            studentForm.errors.temporary_date
                                        }
                                    />
                                </div>
                            )}

                            <div className="grid gap-1.5">
                                <Label>
                                    Pilih Kelas / Jadwal Tujuan yang Masih Ada
                                    Slot
                                </Label>
                                <select
                                    value={studentForm.data.to_class_id}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            'to_class_id',
                                            Number(e.target.value),
                                        )
                                    }
                                    required
                                    className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                >
                                    {studentContext.availableClasses.length ===
                                        0 && (
                                        <option value="">
                                            -- Tidak ada kelas lain yang
                                            memiliki sisa slot --
                                        </option>
                                    )}
                                    {studentContext.availableClasses.map(
                                        (c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name} | {c.days.join(', ')} (
                                                {c.start_time}-{c.end_time}) -
                                                Sisa {c.remaining_quota} slot
                                            </option>
                                        ),
                                    )}
                                </select>
                                <InputError
                                    message={studentForm.errors.to_class_id}
                                />
                            </div>

                            <div className="grid gap-1.5">
                                <Label>Alasan Pengajuan</Label>
                                <textarea
                                    rows={3}
                                    value={studentForm.data.reason}
                                    onChange={(e) =>
                                        studentForm.setData(
                                            'reason',
                                            e.target.value,
                                        )
                                    }
                                    required
                                    placeholder="Contoh: Jadwal ekstrakurikuler sekolah berubah ke sore hari..."
                                    className="rounded-xl border border-[#CBD5E1] p-3 text-sm"
                                />
                                <InputError
                                    message={studentForm.errors.reason}
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={
                                    studentForm.processing ||
                                    studentContext.remainingSwitches <= 0 ||
                                    studentContext.availableClasses.length === 0
                                }
                                className="h-11 w-full bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                            >
                                <Send className="mr-1.5 size-4" />
                                Kirim Pengajuan
                            </Button>
                        </form>

                        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                            <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                Riwayat Pengajuan Anda
                            </h2>
                            <div className="mt-4 space-y-3">
                                {studentContext.requests.length === 0 ? (
                                    <p className="text-sm text-[#64748B]">
                                        Belum pernah mengajukan pindah kelas
                                        atau jadwal.
                                    </p>
                                ) : (
                                    studentContext.requests.map((r) => (
                                        <div
                                            key={r.id}
                                            className="rounded-xl border border-[#E2E8F0] p-4"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-bold text-[#0F172A] uppercase">
                                                    {r.type === 'permanent'
                                                        ? 'Pindah Permanen'
                                                        : `Sementara (${r.temporary_date})`}
                                                </span>
                                                {statusBadge(r.status)}
                                            </div>
                                            <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                                                {r.from_class?.name} {'->'}{' '}
                                                {r.to_class?.name}
                                            </p>
                                            <p className="mt-1 text-xs text-[#475569]">
                                                Alasan: {r.reason}
                                            </p>
                                            {r.review_note && (
                                                <p className="mt-1 text-xs font-medium text-[#0F172A]">
                                                    Catatan Admin:{' '}
                                                    {r.review_note}
                                                </p>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* ==================== TAMPILAN MENTOR (TERPISAH: IZIN | CUTI | GANTI JADWAL) ==================== */}
                {mentorContext && (
                    <div className="space-y-6">
                        {/* Navigasi Cepat 3 Fitur Terpisah & Ringkasan Data */}
                        <div className="grid gap-3 sm:grid-cols-3">
                            <Link
                                href="/mentor/izin"
                                className={`flex min-h-14 items-center justify-between rounded-2xl border p-4 transition-all ${
                                    activeCategory === 'izin'
                                        ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-[0_14px_28px_-14px_rgba(15,23,42,0.35)]'
                                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`flex size-10 items-center justify-center rounded-xl ${
                                            activeCategory === 'izin'
                                                ? 'bg-[#E2A829] text-[#0F172A]'
                                                : 'bg-[#FFFBEB] text-[#B45309]'
                                        }`}
                                    >
                                        <FileClock className="size-5" />
                                    </span>
                                    <div>
                                        <p className="font-display text-sm font-bold">
                                            Pengajuan Izin
                                        </p>
                                        <p
                                            className={`text-xs ${
                                                activeCategory === 'izin'
                                                    ? 'text-slate-300'
                                                    : 'text-[#64748B]'
                                            }`}
                                        >
                                            Absen 1 sesi pertemuan
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                                        activeCategory === 'izin'
                                            ? 'bg-white/15 text-[#E2A829]'
                                            : 'bg-[#F1F5F9] text-[#0F172A]'
                                    }`}
                                >
                                    {mentorCounts.izin}
                                </span>
                            </Link>

                            <Link
                                href="/mentor/cuti"
                                className={`flex min-h-14 items-center justify-between rounded-2xl border p-4 transition-all ${
                                    activeCategory === 'cuti'
                                        ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-[0_14px_28px_-14px_rgba(15,23,42,0.35)]'
                                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`flex size-10 items-center justify-center rounded-xl ${
                                            activeCategory === 'cuti'
                                                ? 'bg-[#E2A829] text-[#0F172A]'
                                                : 'bg-[#FFF1F2] text-[#BE123C]'
                                        }`}
                                    >
                                        <CalendarOff className="size-5" />
                                    </span>
                                    <div>
                                        <p className="font-display text-sm font-bold">
                                            Pengajuan Cuti
                                        </p>
                                        <p
                                            className={`text-xs ${
                                                activeCategory === 'cuti'
                                                    ? 'text-slate-300'
                                                    : 'text-[#64748B]'
                                            }`}
                                        >
                                            Rentang beberapa hari
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                                        activeCategory === 'cuti'
                                            ? 'bg-white/15 text-[#E2A829]'
                                            : 'bg-[#F1F5F9] text-[#0F172A]'
                                    }`}
                                >
                                    {mentorCounts.cuti}
                                </span>
                            </Link>

                            <Link
                                href="/mentor/ganti-jadwal"
                                className={`flex min-h-14 items-center justify-between rounded-2xl border p-4 transition-all ${
                                    activeCategory === 'ganti_jadwal'
                                        ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-[0_14px_28px_-14px_rgba(15,23,42,0.35)]'
                                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`flex size-10 items-center justify-center rounded-xl ${
                                            activeCategory === 'ganti_jadwal'
                                                ? 'bg-[#E2A829] text-[#0F172A]'
                                                : 'bg-[#F1F5F9] text-[#0F172A]'
                                        }`}
                                    >
                                        <CalendarClock className="size-5" />
                                    </span>
                                    <div>
                                        <p className="font-display text-sm font-bold">
                                            Ganti Jadwal
                                        </p>
                                        <p
                                            className={`text-xs ${
                                                activeCategory ===
                                                'ganti_jadwal'
                                                    ? 'text-slate-300'
                                                    : 'text-[#64748B]'
                                            }`}
                                        >
                                            Geser hari / jam sesi
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                                        activeCategory === 'ganti_jadwal'
                                            ? 'bg-white/15 text-[#E2A829]'
                                            : 'bg-[#F1F5F9] text-[#0F172A]'
                                    }`}
                                >
                                    {mentorCounts.ganti_jadwal}
                                </span>
                            </Link>
                        </div>

                        <div className="grid items-start gap-6 lg:grid-cols-[410px_1fr]">
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    mentorForm.post(
                                        '/schedule-requests/mentor',
                                        {
                                            preserveScroll: true,
                                            onSuccess: () =>
                                                mentorForm.reset(
                                                    'session_date',
                                                    'end_date',
                                                    'reschedule_date',
                                                    'reason',
                                                ),
                                        },
                                    );
                                }}
                                className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.06)] sm:p-6 lg:sticky lg:top-24"
                            >
                                <div className="space-y-1 border-b border-[#F1F5F9] pb-3.5">
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                            {activeCategory === 'cuti'
                                                ? 'Form Pengajuan Cuti'
                                                : activeCategory ===
                                                    'ganti_jadwal'
                                                  ? 'Form Ganti Jadwal Mengajar'
                                                  : 'Form Pengajuan Izin'}
                                        </h2>
                                        {categoryBadge(activeCategory)}
                                    </div>
                                    <p className="text-xs leading-relaxed text-[#64748B]">
                                        {activeCategory === 'cuti'
                                            ? 'Pilih cakupan kelas serta tanggal mulai hingga selesai cuti.'
                                            : activeCategory === 'ganti_jadwal'
                                              ? 'Tentukan tanggal sesi semula serta tanggal dan jam pengganti yang diusulkan.'
                                              : 'Jika disetujui, sesi ini akan digantikan oleh mentor lain atau Owner.'}
                                    </p>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="mentor_study_class">
                                        {activeCategory === 'cuti'
                                            ? 'Cakupan Kelas Selama Cuti'
                                            : 'Pilih Kelas'}
                                    </Label>
                                    <select
                                        id="mentor_study_class"
                                        value={mentorForm.data.study_class_id}
                                        onChange={(e) => {
                                            const raw = e.target.value;
                                            const val =
                                                raw === 'all'
                                                    ? 'all'
                                                    : Number(raw);
                                            const picked =
                                                typeof val === 'number'
                                                    ? mentorContext.classes.find(
                                                          (c) => c.id === val,
                                                      )
                                                    : undefined;
                                            mentorForm.setData((prev) => ({
                                                ...prev,
                                                study_class_id: val,
                                                reschedule_start_time:
                                                    picked?.start_time ??
                                                    prev.reschedule_start_time,
                                                reschedule_end_time:
                                                    picked?.end_time ??
                                                    prev.reschedule_end_time,
                                            }));
                                        }}
                                        required
                                        className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                                    >
                                        {activeCategory === 'cuti' &&
                                            mentorContext.classes.length >
                                                0 && (
                                                <option value="all">
                                                    Semua Kelas Aktif Saya (
                                                    {
                                                        mentorContext.classes
                                                            .length
                                                    }{' '}
                                                    kelas)
                                                </option>
                                            )}
                                        {mentorContext.classes.map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name} (Sesi{' '}
                                                {c.session_number}:{' '}
                                                {c.start_time}-{c.end_time})
                                            </option>
                                        ))}
                                    </select>
                                    <InputError
                                        message={
                                            mentorForm.errors.study_class_id
                                        }
                                    />
                                </div>

                                {activeCategory === 'izin' && (
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="izin_date">
                                            Tanggal Sesi Tidak Masuk
                                        </Label>
                                        <Input
                                            id="izin_date"
                                            type="date"
                                            value={mentorForm.data.session_date}
                                            onChange={(e) =>
                                                mentorForm.setData(
                                                    'session_date',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl font-mono"
                                        />
                                        <InputError
                                            message={
                                                mentorForm.errors.session_date
                                            }
                                        />
                                    </div>
                                )}

                                {activeCategory === 'cuti' && (
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="cuti_start">
                                                Tanggal Mulai Cuti
                                            </Label>
                                            <Input
                                                id="cuti_start"
                                                type="date"
                                                value={
                                                    mentorForm.data.session_date
                                                }
                                                onChange={(e) =>
                                                    mentorForm.setData(
                                                        'session_date',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 rounded-xl font-mono"
                                            />
                                            <InputError
                                                message={
                                                    mentorForm.errors
                                                        .session_date
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="cuti_end">
                                                Tanggal Selesai Cuti
                                            </Label>
                                            <Input
                                                id="cuti_end"
                                                type="date"
                                                value={mentorForm.data.end_date}
                                                onChange={(e) =>
                                                    mentorForm.setData(
                                                        'end_date',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 rounded-xl font-mono"
                                            />
                                            <InputError
                                                message={
                                                    mentorForm.errors.end_date
                                                }
                                            />
                                        </div>
                                    </div>
                                )}

                                {activeCategory === 'ganti_jadwal' && (
                                    <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                                        <div className="grid gap-3 sm:grid-cols-2">
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="orig_date">
                                                    Tanggal Jadwal Semula
                                                </Label>
                                                <Input
                                                    id="orig_date"
                                                    type="date"
                                                    value={
                                                        mentorForm.data
                                                            .session_date
                                                    }
                                                    onChange={(e) =>
                                                        mentorForm.setData(
                                                            'session_date',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    className="h-11 rounded-xl bg-white font-mono"
                                                />
                                                <InputError
                                                    message={
                                                        mentorForm.errors
                                                            .session_date
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="new_date">
                                                    Tanggal Pengganti Usulan
                                                </Label>
                                                <Input
                                                    id="new_date"
                                                    type="date"
                                                    value={
                                                        mentorForm.data
                                                            .reschedule_date
                                                    }
                                                    onChange={(e) =>
                                                        mentorForm.setData(
                                                            'reschedule_date',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    className="h-11 rounded-xl bg-white font-mono"
                                                />
                                                <InputError
                                                    message={
                                                        mentorForm.errors
                                                            .reschedule_date
                                                    }
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="new_start">
                                                    Jam Mulai Usulan
                                                </Label>
                                                <Input
                                                    id="new_start"
                                                    type="time"
                                                    value={
                                                        mentorForm.data
                                                            .reschedule_start_time
                                                    }
                                                    onChange={(e) =>
                                                        mentorForm.setData(
                                                            'reschedule_start_time',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    className="h-11 rounded-xl bg-white font-mono"
                                                />
                                                <InputError
                                                    message={
                                                        mentorForm.errors
                                                            .reschedule_start_time
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="new_end">
                                                    Jam Selesai Usulan
                                                </Label>
                                                <Input
                                                    id="new_end"
                                                    type="time"
                                                    value={
                                                        mentorForm.data
                                                            .reschedule_end_time
                                                    }
                                                    onChange={(e) =>
                                                        mentorForm.setData(
                                                            'reschedule_end_time',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    className="h-11 rounded-xl bg-white font-mono"
                                                />
                                                <InputError
                                                    message={
                                                        mentorForm.errors
                                                            .reschedule_end_time
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="grid gap-1.5">
                                    <Label htmlFor="mentor_reason">
                                        {activeCategory === 'cuti'
                                            ? 'Keterangan / Alasan Cuti'
                                            : activeCategory === 'ganti_jadwal'
                                              ? 'Alasan Pergeseran Jadwal'
                                              : 'Alasan Izin Tidak Mengajar'}
                                    </Label>
                                    <textarea
                                        id="mentor_reason"
                                        rows={3}
                                        value={mentorForm.data.reason}
                                        onChange={(e) =>
                                            mentorForm.setData(
                                                'reason',
                                                e.target.value,
                                            )
                                        }
                                        required
                                        placeholder={
                                            activeCategory === 'cuti'
                                                ? 'Contoh: Pelaksanaan KKN kampus / acara keluarga luar kota...'
                                                : activeCategory ===
                                                    'ganti_jadwal'
                                                  ? 'Contoh: Bentrok jadwal ujian praktikum sore, diusulkan geser ke Sabtu...'
                                                  : 'Contoh: Sakit demam / ujian tengah semester kampus...'
                                        }
                                        className="rounded-xl border border-[#CBD5E1] p-3 text-sm text-[#0F172A]"
                                    />
                                    <InputError
                                        message={mentorForm.errors.reason}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={
                                        mentorForm.processing ||
                                        mentorContext.classes.length === 0
                                    }
                                    className="h-11 w-full rounded-xl bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    <Send className="mr-1.5 size-4" />
                                    {activeCategory === 'cuti'
                                        ? 'Kirim Pengajuan Cuti'
                                        : activeCategory === 'ganti_jadwal'
                                          ? 'Kirim Pengajuan Ganti Jadwal'
                                          : 'Kirim Pengajuan Izin'}
                                </Button>
                            </form>

                            <div className="space-y-6">
                                {mentorContext.substitutions.length > 0 && (
                                    <div className="rounded-2xl border border-[#E2A829] bg-[#FEF9C3] p-5">
                                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                                            Tugas Mengajar Pengganti untuk Anda
                                        </h3>
                                        <div className="mt-3 space-y-2">
                                            {mentorContext.substitutions.map(
                                                (s) => (
                                                    <div
                                                        key={s.id}
                                                        className="rounded-xl bg-white p-3 text-xs"
                                                    >
                                                        <span className="font-mono font-bold text-[#0F172A]">
                                                            {s.category ===
                                                                'cuti' &&
                                                            s.end_date
                                                                ? `${formatDateId(s.session_date)} s/d ${formatDateId(s.end_date)}`
                                                                : formatDateId(
                                                                      s.session_date,
                                                                  )}
                                                        </span>{' '}
                                                        —{' '}
                                                        <strong>
                                                            {
                                                                s.study_class
                                                                    ?.name
                                                            }
                                                        </strong>{' '}
                                                        (
                                                        {
                                                            s.study_class
                                                                ?.start_time
                                                        }
                                                        -
                                                        {
                                                            s.study_class
                                                                ?.end_time
                                                        }
                                                        ), menggantikan{' '}
                                                        {s.mentor?.name}
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                )}

                                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                                    <div className="flex items-center justify-between gap-2">
                                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                            {activeCategory === 'cuti'
                                                ? 'Riwayat Pengajuan Cuti Anda'
                                                : activeCategory ===
                                                    'ganti_jadwal'
                                                  ? 'Riwayat Pengajuan Ganti Jadwal Anda'
                                                  : 'Riwayat Pengajuan Izin Anda'}
                                        </h2>
                                        <span className="rounded-lg bg-[#F1F5F9] px-2.5 py-1 font-mono text-xs font-semibold text-[#475569]">
                                            {filteredMentorHistory.length} data
                                        </span>
                                    </div>

                                    <div className="mt-4 space-y-3">
                                        {filteredMentorHistory.length === 0 ? (
                                            <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-6 text-center text-sm text-[#64748B]">
                                                Belum ada riwayat{' '}
                                                {activeCategory === 'cuti'
                                                    ? 'pengajuan cuti'
                                                    : activeCategory ===
                                                        'ganti_jadwal'
                                                      ? 'pengajuan ganti jadwal'
                                                      : 'pengajuan izin'}{' '}
                                                yang tercatat.
                                            </div>
                                        ) : (
                                            filteredMentorHistory.map((r) => (
                                                <div
                                                    key={r.id}
                                                    className="space-y-1.5 rounded-xl border border-[#E2E8F0] p-4"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            {categoryBadge(
                                                                r.category,
                                                            )}
                                                            <span className="font-mono text-xs font-bold text-[#0F172A]">
                                                                {r.category ===
                                                                    'cuti' &&
                                                                r.end_date
                                                                    ? `${formatDateId(r.session_date)} s/d ${formatDateId(r.end_date)}`
                                                                    : formatDateId(
                                                                          r.session_date,
                                                                      )}
                                                            </span>
                                                        </div>
                                                        {statusBadge(r.status)}
                                                    </div>

                                                    <p className="text-sm font-semibold text-[#0F172A]">
                                                        {r.study_class?.name}
                                                    </p>

                                                    {r.category ===
                                                        'ganti_jadwal' &&
                                                        r.reschedule_date && (
                                                            <p className="rounded-lg bg-[#F8FAFC] px-3 py-1.5 font-mono text-xs font-medium text-[#0F172A]">
                                                                Usulan Jadwal
                                                                Baru:{' '}
                                                                {formatDateId(
                                                                    r.reschedule_date,
                                                                )}{' '}
                                                                (
                                                                {
                                                                    r.reschedule_start_time
                                                                }
                                                                -
                                                                {
                                                                    r.reschedule_end_time
                                                                }
                                                                )
                                                            </p>
                                                        )}

                                                    <p className="text-xs text-[#475569]">
                                                        Alasan: {r.reason}
                                                    </p>

                                                    {r.substitute && (
                                                        <p className="text-xs font-semibold text-[#047857]">
                                                            Digantikan oleh:{' '}
                                                            {r.substitute.name}{' '}
                                                            (
                                                            {roleLabel(
                                                                r.substitute
                                                                    .role,
                                                            )}
                                                            )
                                                        </p>
                                                    )}

                                                    {r.status === 'approved' &&
                                                        r.category ===
                                                            'ganti_jadwal' &&
                                                        !r.substitute && (
                                                            <p className="text-xs font-semibold text-[#047857]">
                                                                Jadwal sesi
                                                                berhasil digeser
                                                                (Anda tetap
                                                                mengajar pada
                                                                jadwal pengganti
                                                                usulan).
                                                            </p>
                                                        )}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ==================== TAMPILAN ADMIN / OWNER ==================== */}
                {staffContext && (
                    <div className="grid items-start gap-6 lg:grid-cols-2">
                        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                            <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                1. Pengajuan Pindah Kelas / Jadwal Murid
                            </h2>
                            <div className="mt-4 space-y-3">
                                {staffContext.studentRequests.length === 0 ? (
                                    <p className="text-sm text-[#64748B]">
                                        Tidak ada pengajuan pindah kelas murid.
                                    </p>
                                ) : (
                                    staffContext.studentRequests.map((r) => (
                                        <div
                                            key={r.id}
                                            className="space-y-2 rounded-xl border border-[#E2E8F0] p-4"
                                        >
                                            <div className="flex items-center justify-between">
                                                <p className="font-semibold text-[#0F172A]">
                                                    {r.student?.user?.name}{' '}
                                                    <span className="font-mono text-xs text-[#64748B]">
                                                        (
                                                        {
                                                            r.student
                                                                ?.student_code
                                                        }
                                                        )
                                                    </span>
                                                </p>
                                                {statusBadge(r.status)}
                                            </div>
                                            <p className="text-xs text-[#334155]">
                                                Jenis:{' '}
                                                <strong>
                                                    {r.type === 'permanent'
                                                        ? 'Permanen'
                                                        : `Sementara (${r.temporary_date})`}
                                                </strong>{' '}
                                                | {r.from_class?.name} {'->'}{' '}
                                                <strong>
                                                    {r.to_class?.name}
                                                </strong>
                                            </p>
                                            <p className="text-xs text-[#64748B]">
                                                Alasan: {r.reason}
                                            </p>

                                            {r.status === 'pending' && (
                                                <div className="flex gap-2 pt-2">
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        onClick={() =>
                                                            router.post(
                                                                `/schedule-requests/student/${r.id}/review`,
                                                                {
                                                                    decision:
                                                                        'approved',
                                                                },
                                                            )
                                                        }
                                                        className="bg-[#E2A829] font-semibold text-[#0F172A]"
                                                    >
                                                        <Check className="mr-1 size-3.5" />
                                                        ACC Pindah
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            router.post(
                                                                `/schedule-requests/student/${r.id}/review`,
                                                                {
                                                                    decision:
                                                                        'rejected',
                                                                    review_note:
                                                                        'Jadwal tidak memungkinkan',
                                                                },
                                                            )
                                                        }
                                                        className="border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]"
                                                    >
                                                        <X className="mr-1 size-3.5" />
                                                        Tolak
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </div>
                        </section>

                        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                            <div className="space-y-3 border-b border-[#F1F5F9] pb-4">
                                <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                    2. Pengajuan Izin, Cuti, & Ganti Jadwal
                                    Mentor
                                </h2>

                                {/* Filter Kategori agar Data Alasan Ketidakhadiran Mentor Jelas */}
                                <div className="flex flex-wrap gap-1.5">
                                    {(
                                        [
                                            {
                                                key: 'all',
                                                label: `Semua (${staffCounts.all})`,
                                            },
                                            {
                                                key: 'izin',
                                                label: `Izin (${staffCounts.izin})`,
                                            },
                                            {
                                                key: 'cuti',
                                                label: `Cuti (${staffCounts.cuti})`,
                                            },
                                            {
                                                key: 'ganti_jadwal',
                                                label: `Ganti Jadwal (${staffCounts.ganti_jadwal})`,
                                            },
                                        ] as const
                                    ).map((tab) => (
                                        <button
                                            key={tab.key}
                                            type="button"
                                            onClick={() =>
                                                setStaffFilter(tab.key)
                                            }
                                            className={`min-h-9 rounded-xl px-3 text-xs font-semibold transition-colors ${
                                                staffFilter === tab.key
                                                    ? 'bg-[#0F172A] text-[#E2A829]'
                                                    : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A]'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-4 space-y-3">
                                {filteredStaffMentorRequests.length === 0 ? (
                                    <p className="text-sm text-[#64748B]">
                                        Tidak ada data pengajuan mentor pada
                                        kategori ini.
                                    </p>
                                ) : (
                                    filteredStaffMentorRequests.map((m) => {
                                        const cat: MentorCategory =
                                            m.category ?? 'izin';
                                        const needsSubstitute =
                                            cat === 'izin' || cat === 'cuti';

                                        return (
                                            <div
                                                key={m.id}
                                                className="space-y-2 rounded-xl border border-[#E2E8F0] p-4"
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <div className="flex flex-wrap items-center gap-2">
                                                        {categoryBadge(cat)}
                                                        <p className="font-semibold text-[#0F172A]">
                                                            {m.mentor?.name}
                                                        </p>
                                                    </div>
                                                    {statusBadge(m.status)}
                                                </div>

                                                <p className="text-xs text-[#334155]">
                                                    Kelas:{' '}
                                                    <strong>
                                                        {m.study_class?.name}
                                                    </strong>{' '}
                                                    ({m.study_class?.start_time}
                                                    -{m.study_class?.end_time})
                                                </p>

                                                <p className="font-mono text-xs text-[#0F172A]">
                                                    {cat === 'cuti' &&
                                                    m.end_date
                                                        ? `Periode Cuti: ${formatDateId(m.session_date)} s/d ${formatDateId(m.end_date)}`
                                                        : cat === 'ganti_jadwal'
                                                          ? `Jadwal Awal: ${formatDateId(m.session_date)} -> Usulan: ${formatDateId(m.reschedule_date)} (${m.reschedule_start_time}-${m.reschedule_end_time})`
                                                          : `Tanggal Izin: ${formatDateId(m.session_date)}`}
                                                </p>

                                                <p className="text-xs text-[#64748B]">
                                                    Alasan: {m.reason}
                                                </p>

                                                {m.substitute && (
                                                    <p className="text-xs font-semibold text-[#047857]">
                                                        Pengganti:{' '}
                                                        {m.substitute.name} (
                                                        {roleLabel(
                                                            m.substitute.role,
                                                        )}
                                                        )
                                                    </p>
                                                )}

                                                {m.status === 'pending' && (
                                                    <div className="space-y-2 border-t border-[#F1F5F9] pt-2.5">
                                                        <Label className="text-xs">
                                                            {needsSubstitute
                                                                ? 'Pilih Pengajar Pengganti (Wajib untuk Izin/Cuti)'
                                                                : 'Pengajar Pengganti (Opsional bila tukar mentor)'}
                                                        </Label>
                                                        <select
                                                            value={
                                                                subSelect[
                                                                    m.id
                                                                ] ?? ''
                                                            }
                                                            onChange={(e) =>
                                                                setSubSelect(
                                                                    (prev) => ({
                                                                        ...prev,
                                                                        [m.id]: e
                                                                            .target
                                                                            .value
                                                                            ? Number(
                                                                                  e
                                                                                      .target
                                                                                      .value,
                                                                              )
                                                                            : '',
                                                                    }),
                                                                )
                                                            }
                                                            className="h-10 w-full rounded-lg border border-[#CBD5E1] bg-white px-3 text-xs"
                                                        >
                                                            <option value="">
                                                                {needsSubstitute
                                                                    ? '-- Pilih Pengajar Pengganti --'
                                                                    : '-- Tanpa Pengganti (Mentor Mengajar di Jadwal Baru) --'}
                                                            </option>
                                                            {staffContext.substituteCandidates
                                                                .filter(
                                                                    (cand) =>
                                                                        cand.id !==
                                                                        m.mentor
                                                                            ?.id,
                                                                )
                                                                .map((cand) => (
                                                                    <option
                                                                        key={
                                                                            cand.id
                                                                        }
                                                                        value={
                                                                            cand.id
                                                                        }
                                                                    >
                                                                        {
                                                                            cand.name
                                                                        }{' '}
                                                                        (
                                                                        {cand.role ===
                                                                        'master'
                                                                            ? 'Owner Langsung Mengajar'
                                                                            : 'Mentor Pengganti'}
                                                                        )
                                                                    </option>
                                                                ))}
                                                        </select>
                                                        <div className="flex flex-wrap gap-2">
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                disabled={
                                                                    needsSubstitute &&
                                                                    !subSelect[
                                                                        m.id
                                                                    ]
                                                                }
                                                                onClick={() =>
                                                                    router.post(
                                                                        `/schedule-requests/mentor/${m.id}/review`,
                                                                        {
                                                                            decision:
                                                                                'approved',
                                                                            substitute_user_id:
                                                                                subSelect[
                                                                                    m
                                                                                        .id
                                                                                ] ||
                                                                                null,
                                                                        },
                                                                    )
                                                                }
                                                                className="min-h-10 bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                                            >
                                                                <Check className="mr-1 size-3.5" />
                                                                {needsSubstitute
                                                                    ? 'ACC & Tugaskan Pengganti'
                                                                    : 'ACC Ganti Jadwal'}
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="outline"
                                                                onClick={() =>
                                                                    router.post(
                                                                        `/schedule-requests/mentor/${m.id}/review`,
                                                                        {
                                                                            decision:
                                                                                'rejected',
                                                                        },
                                                                    )
                                                                }
                                                                className="min-h-10 border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]"
                                                            >
                                                                <X className="mr-1 size-3.5" />
                                                                Tolak
                                                            </Button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </>
    );
}
