import { Head, router, useForm } from '@inertiajs/react';
import { ClipboardEdit, Download, FileSpreadsheet, Save } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type RosterItem = {
    student_id: number;
    student_code: string;
    name: string;
    guardian_phone: string;
    status: 'hadir' | 'sakit' | 'izin' | 'alpha';
    wa_notified_at?: string | null;
    wa_error?: string | null;
};

type Props = {
    roleView: 'master' | 'admin' | 'mentor' | 'student';
    date?: string;
    selectedClassId?: number | null;
    canTeach?: boolean;
    lateToleranceMinutes?: number;
    classes?: {
        id: number;
        name: string;
        session_number: number;
        start_time: string;
        end_time: string;
        days: string[];
    }[];
    activeClass?: {
        id: number;
        name: string;
        level_name?: string | null;
        days: string[];
        session_number: number;
        start_time: string;
        end_time: string;
        mentor_name: string;
        is_substitute: boolean;
        session?: {
            id: number;
            checked_in_at: string;
            late_minutes: number;
            taught_by?: string | null;
            topic_notes?: string | null;
        } | null;
        roster: RosterItem[];
    } | null;
    recentSessions?: {
        id: number;
        session_date: string;
        session_number: number;
        checked_in_at: string;
        late_minutes: number;
        hadir_count: number;
        alpha_count: number;
        study_class?: { name: string };
        teacher?: { name: string };
    }[];
    studentAttendance?: {
        records: {
            data: {
                id: number;
                status: string;
                class_session?: {
                    session_date: string;
                    session_number: number;
                    study_class?: { name: string };
                    teacher?: { name: string };
                };
            }[];
        };
        summary: { hadir: number; sakit: number; izin: number; alpha: number };
    };
};

export default function AttendanceIndex({
    roleView,
    date = '',
    selectedClassId,
    canTeach = false,
    classes = [],
    activeClass,
    recentSessions = [],
    studentAttendance,
}: Props) {
    const [showAttendanceModal, setShowAttendanceModal] = useState(false);

    const form = useForm({
        study_class_id: activeClass?.id ?? 0,
        session_date: date,
        topic_notes: activeClass?.session?.topic_notes ?? '',
        attendances: (activeClass?.roster ?? []).map((r) => ({
            student_id: r.student_id,
            status: r.status,
        })),
    });

    useEffect(() => {
        form.setData({
            study_class_id: activeClass?.id ?? 0,
            session_date: date,
            topic_notes: activeClass?.session?.topic_notes ?? '',
            attendances: (activeClass?.roster ?? []).map((r) => ({
                student_id: r.student_id,
                status: r.status,
            })),
        });
    }, [activeClass?.id, date]);

    if (roleView === 'student' && studentAttendance) {
        return (
            <>
                <Head title="Riwayat Kehadiran Belajar" />
                <div className="space-y-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <div>
                            <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                                Daftar Kehadiran Murid
                            </h1>
                            <p className="text-sm text-[#475569]">
                                Rekap presensi setiap sesi bimbingan belajar di
                                Rubelia.
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-xl"
                            >
                                <a href="/exports/student-attendance/pdf">
                                    <Download className="mr-1.5 size-4" />
                                    Unduh PDF
                                </a>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-xl"
                            >
                                <a href="/exports/student-attendance/excel">
                                    <FileSpreadsheet className="mr-1.5 size-4" />
                                    Unduh Excel
                                </a>
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-4">
                            <p className="font-mono text-2xl font-bold text-[#047857]">
                                {studentAttendance.summary.hadir}
                            </p>
                            <p className="text-xs font-semibold text-[#047857]">
                                Hadir
                            </p>
                        </div>
                        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4">
                            <p className="font-mono text-2xl font-bold text-[#334155]">
                                {studentAttendance.summary.sakit}
                            </p>
                            <p className="text-xs font-semibold text-[#475569]">
                                Sakit
                            </p>
                        </div>
                        <div className="rounded-2xl border border-amber-200 bg-[#FFFBEB] p-4">
                            <p className="font-mono text-2xl font-bold text-[#B45309]">
                                {studentAttendance.summary.izin}
                            </p>
                            <p className="text-xs font-semibold text-[#B45309]">
                                Izin
                            </p>
                        </div>
                        <div className="rounded-2xl border border-[#FECDD3] bg-[#FFF1F2] p-4">
                            <p className="font-mono text-2xl font-bold text-[#BE123C]">
                                {studentAttendance.summary.alpha}
                            </p>
                            <p className="text-xs font-semibold text-[#BE123C]">
                                Alpha (Tanpa Keterangan)
                            </p>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6">
                        <div className="divide-y divide-[#F1F5F9]">
                            {studentAttendance.records.data.length === 0 ? (
                                <p className="py-6 text-center text-sm text-[#64748B]">
                                    Belum ada catatan kehadiran.
                                </p>
                            ) : (
                                studentAttendance.records.data.map((row) => (
                                    <div
                                        key={row.id}
                                        className="flex items-center justify-between py-3"
                                    >
                                        <div>
                                            <p className="font-semibold text-[#0F172A]">
                                                {row.class_session?.study_class
                                                    ?.name ?? '-'}{' '}
                                                (Sesi{' '}
                                                {
                                                    row.class_session
                                                        ?.session_number
                                                }
                                                )
                                            </p>
                                            <p className="font-mono text-xs text-[#64748B]">
                                                Tanggal:{' '}
                                                {
                                                    row.class_session
                                                        ?.session_date
                                                }{' '}
                                                | Pengajar:{' '}
                                                {row.class_session?.teacher
                                                    ?.name ?? '-'}
                                            </p>
                                        </div>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                                                row.status === 'hadir'
                                                    ? 'bg-[#ECFDF5] text-[#047857]'
                                                    : row.status === 'alpha'
                                                      ? 'bg-[#FFF1F2] text-[#BE123C]'
                                                      : 'bg-[#FFFBEB] text-[#B45309]'
                                            }`}
                                        >
                                            {row.status}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </>
        );
    }

    const setStudentStatus = (
        studentId: number,
        status: 'hadir' | 'sakit' | 'izin' | 'alpha',
    ) => {
        form.setData(
            'attendances',
            form.data.attendances.map((a) =>
                a.student_id === studentId ? { ...a, status } : a,
            ),
        );
    };

    return (
        <>
            <Head title="Absensi Sesi & Kehadiran Murid" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Absensi Sesi & Daftar Hadir Murid
                        </h1>
                        <p className="text-sm text-[#475569]">
                            Murid berstatus{' '}
                            <strong className="text-[#BE123C]">Alpha</strong>{' '}
                            otomatis memicu notifikasi WhatsApp Fonnte ke nomor
                            Wali Murid.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {canTeach &&
                            activeClass &&
                            activeClass.roster.length > 0 && (
                                <Button
                                    type="button"
                                    onClick={() => setShowAttendanceModal(true)}
                                    className="h-11 w-full rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                                >
                                    <ClipboardEdit className="mr-1.5 size-4" />
                                    {activeClass.session
                                        ? 'Edit Absensi Murid'
                                        : 'Isi Absensi Murid'}
                                </Button>
                            )}
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/mentor-attendance/pdf">
                                <Download className="mr-1.5 size-4" />
                                Rekap Sesi (PDF)
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/mentor-attendance/excel">
                                <FileSpreadsheet className="mr-1.5 size-4" />
                                Rekap Sesi (Excel)
                            </a>
                        </Button>
                        {(roleView === 'master' || roleView === 'admin') && (
                            <Button
                                asChild
                                variant="outline"
                                className="h-11 rounded-xl"
                            >
                                <a href="/exports/student-attendance/excel">
                                    <FileSpreadsheet className="mr-1.5 size-4" />
                                    Absen Murid (Excel)
                                </a>
                            </Button>
                        )}
                    </div>
                </div>

                <section className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-end">
                    <div className="flex-1">
                        <Label>Pilih Kelas & Sesi</Label>
                        <select
                            value={selectedClassId ?? ''}
                            onChange={(e) =>
                                router.get(
                                    '/attendance',
                                    { class_id: e.target.value, date },
                                    { preserveState: true },
                                )
                            }
                            className="mt-1 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                        >
                            {classes.map((c) => (
                                <option key={c.id} value={c.id}>
                                    Sesi {c.session_number} ({c.start_time}-
                                    {c.end_time}) - {c.name} [
                                    {c.days.join(', ')}]
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <Label>Tanggal Pertemuan</Label>
                        <Input
                            type="date"
                            value={date}
                            onChange={(e) =>
                                router.get(
                                    '/attendance',
                                    {
                                        class_id: selectedClassId,
                                        date: e.target.value,
                                    },
                                    { preserveState: true },
                                )
                            }
                            className="mt-1 h-11 rounded-xl font-mono"
                        />
                    </div>
                </section>

                {/* MODAL FORM PENGISIAN ABSENSI MURID & JURNAL MATERI */}
                {canTeach && activeClass && (
                    <Dialog
                        open={showAttendanceModal}
                        onOpenChange={setShowAttendanceModal}
                    >
                        <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                            <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                                <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                    Form Absensi Murid: {activeClass.name}
                                </DialogTitle>
                                <DialogDescription className="font-mono text-xs text-[#64748B]">
                                    Sesi {activeClass.session_number} (
                                    {activeClass.start_time}-
                                    {activeClass.end_time}) • Tanggal: {date}
                                </DialogDescription>
                            </DialogHeader>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    form.post('/attendance', {
                                        preserveScroll: true,
                                        onSuccess: () =>
                                            setShowAttendanceModal(false),
                                    });
                                }}
                                className="flex min-h-0 flex-1 flex-col"
                            >
                                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                                    <div className="divide-y divide-[#F1F5F9]">
                                        {activeClass.roster.map((st) => {
                                            const currentStatus =
                                                form.data.attendances.find(
                                                    (a) =>
                                                        a.student_id ===
                                                        st.student_id,
                                                )?.status ?? 'hadir';
                                            return (
                                                <div
                                                    key={st.student_id}
                                                    className="flex flex-col justify-between gap-3 py-3 sm:flex-row sm:items-center"
                                                >
                                                    <div>
                                                        <p className="font-semibold text-[#0F172A]">
                                                            {st.name}{' '}
                                                            <span className="font-mono text-xs text-[#64748B]">
                                                                (
                                                                {
                                                                    st.student_code
                                                                }
                                                                )
                                                            </span>
                                                        </p>
                                                        <p className="font-mono text-xs text-[#64748B]">
                                                            WA Wali:{' '}
                                                            {st.guardian_phone}
                                                        </p>
                                                    </div>

                                                    <div className="grid grid-cols-4 gap-1.5 sm:w-72">
                                                        {(
                                                            [
                                                                'hadir',
                                                                'sakit',
                                                                'izin',
                                                                'alpha',
                                                            ] as const
                                                        ).map((opt) => {
                                                            const active =
                                                                currentStatus ===
                                                                opt;
                                                            return (
                                                                <button
                                                                    key={opt}
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setStudentStatus(
                                                                            st.student_id,
                                                                            opt,
                                                                        )
                                                                    }
                                                                    className={`h-11 rounded-xl border text-xs font-bold uppercase transition-colors ${
                                                                        active
                                                                            ? opt ===
                                                                              'hadir'
                                                                                ? 'border-[#047857] bg-[#047857] text-white'
                                                                                : opt ===
                                                                                    'alpha'
                                                                                  ? 'border-[#BE123C] bg-[#BE123C] text-white'
                                                                                  : 'border-[#0F172A] bg-[#0F172A] text-[#E2A829]'
                                                                            : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569]'
                                                                    }`}
                                                                >
                                                                    {opt}
                                                                </button>
                                                            );
                                                        })}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="border-t border-[#F1F5F9] pt-3">
                                        <Label>
                                            Catatan Materi / Perkembangan Sesi
                                            (Jurnal Mengajar)
                                        </Label>
                                        <Input
                                            value={form.data.topic_notes}
                                            onChange={(e) =>
                                                form.setData(
                                                    'topic_notes',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Contoh: Latihan persamaan linear satu variabel & evaluasi kuis..."
                                            className="mt-1.5 h-11 rounded-xl"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            setShowAttendanceModal(false)
                                        }
                                        className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                    >
                                        Batal
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={form.processing}
                                        className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                    >
                                        <Save className="mr-1.5 size-4" />
                                        {form.processing
                                            ? 'Menyimpan...'
                                            : 'Simpan Absensi & Kirim WA Alpha'}
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                )}

                {activeClass && (
                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <div className="flex flex-col justify-between gap-3 border-b border-[#F1F5F9] pb-4 sm:flex-row sm:items-center">
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="rounded bg-[#0F172A] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#E2A829]">
                                        Sesi {activeClass.session_number} (
                                        {activeClass.start_time}-
                                        {activeClass.end_time})
                                    </span>
                                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                        {activeClass.name}
                                    </h2>
                                    {activeClass.is_substitute && (
                                        <span className="rounded bg-[#FEF9C3] px-2 py-0.5 text-xs font-semibold text-[#713F12]">
                                            Mode Pengganti / Owner
                                        </span>
                                    )}
                                </div>
                                {activeClass.session?.topic_notes && (
                                    <p className="mt-1 text-xs text-[#475569]">
                                        Jurnal Materi:{' '}
                                        <strong className="text-[#0F172A]">
                                            {activeClass.session.topic_notes}
                                        </strong>
                                    </p>
                                )}
                            </div>

                            {canTeach && activeClass.roster.length > 0 && (
                                <Button
                                    type="button"
                                    onClick={() => setShowAttendanceModal(true)}
                                    className="h-11 rounded-xl bg-[#E2A829] px-4 text-xs font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    <ClipboardEdit className="mr-1.5 size-3.5" />
                                    {activeClass.session
                                        ? 'Edit Daftar Hadir'
                                        : 'Isi Daftar Hadir'}
                                </Button>
                            )}
                        </div>

                        {activeClass.roster.length === 0 ? (
                            <p className="py-6 text-center text-sm text-[#64748B]">
                                Belum ada murid aktif yang terdaftar pada kelas
                                ini.
                            </p>
                        ) : (
                            <div className="divide-y divide-[#F1F5F9]">
                                {activeClass.roster.map((st) => (
                                    <div
                                        key={st.student_id}
                                        className="flex items-center justify-between gap-3 py-3"
                                    >
                                        <div>
                                            <p className="font-semibold text-[#0F172A]">
                                                {st.name}{' '}
                                                <span className="font-mono text-xs text-[#64748B]">
                                                    ({st.student_code})
                                                </span>
                                            </p>
                                            <p className="font-mono text-xs text-[#64748B]">
                                                WA Wali: {st.guardian_phone}
                                                {st.wa_notified_at && (
                                                    <span className="ml-2 text-[#047857]">
                                                        [WA Terkirim{' '}
                                                        {st.wa_notified_at}]
                                                    </span>
                                                )}
                                                {st.wa_error && (
                                                    <span className="ml-2 text-[#BE123C]">
                                                        [{st.wa_error}]
                                                    </span>
                                                )}
                                            </p>
                                        </div>

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-bold uppercase ${
                                                !activeClass.session
                                                    ? 'bg-[#F1F5F9] text-[#64748B]'
                                                    : st.status === 'hadir'
                                                      ? 'bg-[#ECFDF5] text-[#047857]'
                                                      : st.status === 'alpha'
                                                        ? 'bg-[#FFF1F2] text-[#BE123C]'
                                                        : 'bg-[#FFFBEB] text-[#B45309]'
                                            }`}
                                        >
                                            {activeClass.session
                                                ? st.status
                                                : 'Belum Diisi'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}

                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                        Riwayat Sesi Kelas Terbaru
                    </h2>

                    {recentSessions.length === 0 ? (
                        <p className="mt-4 py-6 text-center text-sm text-[#64748B]">
                            Belum ada riwayat sesi tercatat.
                        </p>
                    ) : (
                        <div className="mt-3 overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead>
                                    <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#475569] uppercase">
                                        <th className="px-3 py-2.5">Tanggal</th>
                                        <th className="px-3 py-2.5">
                                            Kelas & Sesi
                                        </th>
                                        <th className="px-3 py-2.5">
                                            Pengajar
                                        </th>
                                        <th className="px-3 py-2.5">
                                            Hadir / Alpha
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F1F5F9]">
                                    {recentSessions.map((s) => (
                                        <tr key={s.id}>
                                            <td className="px-3 py-3 font-mono text-xs">
                                                {s.session_date}
                                            </td>
                                            <td className="px-3 py-3 font-semibold text-[#0F172A]">
                                                {s.study_class?.name} (Sesi{' '}
                                                {s.session_number})
                                            </td>
                                            <td className="px-3 py-3">
                                                {s.teacher?.name}
                                            </td>
                                            <td className="px-3 py-3 font-mono text-xs">
                                                Hadir: {s.hadir_count} | Alpha:{' '}
                                                {s.alpha_count}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}
