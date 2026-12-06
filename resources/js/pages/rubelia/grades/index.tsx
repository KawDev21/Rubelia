import { Head, router, useForm } from '@inertiajs/react';
import { Download, FileSpreadsheet, Plus, Trash2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import InputError from '@/components/input-error';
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

type GradeRow = {
    id: number;
    subject_topic: string;
    graded_at: string;
    score: number;
    notes?: string | null;
    student?: { student_code: string; user?: { name: string } };
    study_class?: { name: string };
    mentor?: { name: string };
};

type Props = {
    roleView: 'master' | 'admin' | 'mentor' | 'student';
    averageScore?: number;
    classes?: { id: number; name: string; session_number: number }[];
    selectedClassId?: number | null;
    studentsInClass?: { id: number; student_code: string; name: string }[];
    grades: {
        data: GradeRow[];
    };
};

export default function GradesIndex({
    roleView,
    averageScore = 0,
    classes = [],
    selectedClassId,
    studentsInClass = [],
    grades,
}: Props) {
    const canInput = roleView !== 'student';
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        student_id: studentsInClass[0]?.id ?? ('' as number | ''),
        study_class_id: selectedClassId ?? ('' as number | ''),
        subject_topic: '',
        graded_at: new Date().toISOString().slice(0, 10),
        score: 85,
        notes: '',
    });

    useEffect(() => {
        form.setData((prev) => ({
            ...prev,
            study_class_id: selectedClassId ?? '',
            student_id: studentsInClass[0]?.id ?? '',
        }));
    }, [selectedClassId, studentsInClass]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/grades', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset('subject_topic', 'notes');
                setModalOpen(false);
            },
        });
    };

    return (
        <>
            <Head title="Daftar Nilai Akademik" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            {roleView === 'student'
                                ? 'Daftar Nilai & Perkembangan Belajar'
                                : 'Input & Rekap Nilai Murid'}
                        </h1>
                        <p className="text-sm text-[#475569]">
                            {roleView === 'student'
                                ? `Rata-rata nilai evaluasi saat ini: ${averageScore}`
                                : 'Catat hasil latihan, ulangan harian, maupun evaluasi berkala murid.'}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {canInput && (
                            <Button
                                type="button"
                                onClick={() => setModalOpen(true)}
                                className="h-11 w-full rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                            >
                                <Plus className="mr-1.5 size-4" />
                                Input Nilai Baru
                            </Button>
                        )}
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/student-grades/pdf">
                                <Download className="mr-1.5 size-4" />
                                Ekspor PDF
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/student-grades/excel">
                                <FileSpreadsheet className="mr-1.5 size-4" />
                                Ekspor Excel
                            </a>
                        </Button>
                    </div>
                </div>

                {/* MODAL INPUT NILAI BARU */}
                {canInput && (
                    <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                        <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                            <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                                <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                    Input Nilai Akademik Baru
                                </DialogTitle>
                                <DialogDescription className="text-xs text-[#64748B]">
                                    Pilih kelas, murid, topik evaluasi, serta
                                    nilai dan catatan perkembangan.
                                </DialogDescription>
                            </DialogHeader>

                            <form
                                onSubmit={submit}
                                className="flex min-h-0 flex-1 flex-col"
                            >
                                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                                    <div className="grid gap-1.5">
                                        <Label>Pilih Kelas</Label>
                                        <select
                                            value={selectedClassId ?? ''}
                                            onChange={(e) => {
                                                const cid = Number(
                                                    e.target.value,
                                                );
                                                form.setData(
                                                    'study_class_id',
                                                    cid,
                                                );
                                                router.get(
                                                    '/grades',
                                                    { class_id: cid },
                                                    { preserveState: true },
                                                );
                                            }}
                                            className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            {classes.map((c) => (
                                                <option key={c.id} value={c.id}>
                                                    {c.name} (Sesi{' '}
                                                    {c.session_number})
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Pilih Murid di Kelas Ini</Label>
                                        <select
                                            value={form.data.student_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    'student_id',
                                                    Number(e.target.value),
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="">
                                                -- Pilih Murid --
                                            </option>
                                            {studentsInClass.map((s) => (
                                                <option key={s.id} value={s.id}>
                                                    {s.name} ({s.student_code})
                                                </option>
                                            ))}
                                        </select>
                                        <InputError
                                            message={form.errors.student_id}
                                        />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>
                                            Mata Pelajaran / Topik Evaluasi
                                        </Label>
                                        <Input
                                            value={form.data.subject_topic}
                                            onChange={(e) =>
                                                form.setData(
                                                    'subject_topic',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            placeholder="Contoh: Matematika - Pecahan & Desimal"
                                            className="h-11 rounded-xl"
                                        />
                                        <InputError
                                            message={form.errors.subject_topic}
                                        />
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="grid gap-1.5">
                                            <Label>Tanggal Penilaian</Label>
                                            <Input
                                                type="date"
                                                value={form.data.graded_at}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'graded_at',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 rounded-xl font-mono"
                                            />
                                        </div>
                                        <div className="grid gap-1.5">
                                            <Label>Nilai (0 - 100)</Label>
                                            <Input
                                                type="number"
                                                min={0}
                                                max={100}
                                                step="0.5"
                                                value={form.data.score}
                                                onChange={(e) =>
                                                    form.setData(
                                                        'score',
                                                        Number(e.target.value),
                                                    )
                                                }
                                                required
                                                className="h-11 rounded-xl font-mono"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>
                                            Catatan Perkembangan dari Mentor
                                        </Label>
                                        <textarea
                                            rows={3}
                                            value={form.data.notes}
                                            onChange={(e) =>
                                                form.setData(
                                                    'notes',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Catatan pemahaman materi atau saran latihan..."
                                            className="rounded-xl border border-[#CBD5E1] p-3 text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setModalOpen(false)}
                                        className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                    >
                                        Batal
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={
                                            form.processing ||
                                            !form.data.student_id
                                        }
                                        className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                    >
                                        <Plus className="mr-1.5 size-4" />
                                        Simpan Nilai
                                    </Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                )}

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    {grades.data.length === 0 ? (
                        <p className="py-8 text-center text-sm text-[#64748B]">
                            Belum ada data nilai tercatat.
                        </p>
                    ) : (
                        <>
                            {/* Mobile Stacked Cards (< 768px) */}
                            <div className="space-y-3 md:hidden">
                                {grades.data.map((g) => (
                                    <div
                                        key={g.id}
                                        className="space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <p className="font-semibold text-[#0F172A]">
                                                    {g.subject_topic}
                                                </p>
                                                {canInput && (
                                                    <p className="text-xs font-medium text-[#334155]">
                                                        {g.student?.user?.name}{' '}
                                                        <span className="font-mono text-[#64748B]">
                                                            (
                                                            {
                                                                g.student
                                                                    ?.student_code
                                                            }
                                                            )
                                                        </span>
                                                    </p>
                                                )}
                                                <p className="font-mono text-[11px] text-[#64748B]">
                                                    {g.graded_at} •{' '}
                                                    {g.study_class?.name ?? '-'}
                                                </p>
                                            </div>
                                            <span className="shrink-0 rounded-lg bg-[#FEF9C3] px-3 py-1 font-mono text-sm font-bold text-[#0F172A]">
                                                {g.score}
                                            </span>
                                        </div>
                                        {g.notes && (
                                            <p className="border-t border-[#E2E8F0] pt-2 text-xs text-[#475569]">
                                                Catatan: {g.notes}
                                            </p>
                                        )}
                                        {canInput && (
                                            <div className="pt-1">
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-11 w-full rounded-lg bg-white text-xs text-[#BE123C]"
                                                    onClick={() => {
                                                        if (
                                                            confirm(
                                                                'Hapus data nilai ini?',
                                                            )
                                                        ) {
                                                            router.delete(
                                                                `/grades/${g.id}`,
                                                            );
                                                        }
                                                    }}
                                                >
                                                    <Trash2 className="mr-1.5 size-3.5 text-[#BE123C]" />
                                                    Hapus Nilai
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Desktop Table (>= 768px) */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#475569] uppercase">
                                            <th className="px-3 py-2.5">
                                                Tanggal
                                            </th>
                                            {canInput && (
                                                <th className="px-3 py-2.5">
                                                    Murid
                                                </th>
                                            )}
                                            <th className="px-3 py-2.5">
                                                Materi / Topik
                                            </th>
                                            <th className="px-3 py-2.5">
                                                Nilai
                                            </th>
                                            <th className="px-3 py-2.5">
                                                Catatan Mentor
                                            </th>
                                            {canInput && (
                                                <th className="px-3 py-2.5 text-right">
                                                    Aksi
                                                </th>
                                            )}
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#F1F5F9]">
                                        {grades.data.map((g) => (
                                            <tr key={g.id}>
                                                <td className="px-3 py-3 font-mono text-xs">
                                                    {g.graded_at}
                                                </td>
                                                {canInput && (
                                                    <td className="px-3 py-3 font-semibold text-[#0F172A]">
                                                        {g.student?.user?.name}{' '}
                                                        <span className="font-mono text-xs text-[#64748B]">
                                                            (
                                                            {
                                                                g.student
                                                                    ?.student_code
                                                            }
                                                            )
                                                        </span>
                                                    </td>
                                                )}
                                                <td className="px-3 py-3">
                                                    <p className="font-semibold text-[#0F172A]">
                                                        {g.subject_topic}
                                                    </p>
                                                    <p className="text-xs text-[#64748B]">
                                                        {g.study_class?.name} |
                                                        Mentor:{' '}
                                                        {g.mentor?.name ?? '-'}
                                                    </p>
                                                </td>
                                                <td className="px-3 py-3">
                                                    <span className="rounded-lg bg-[#FEF9C3] px-2.5 py-1 font-mono text-sm font-bold text-[#0F172A]">
                                                        {g.score}
                                                    </span>
                                                </td>
                                                <td className="px-3 py-3 text-xs text-[#475569]">
                                                    {g.notes || '-'}
                                                </td>
                                                {canInput && (
                                                    <td className="px-3 py-3 text-right">
                                                        <Button
                                                            type="button"
                                                            size="sm"
                                                            variant="outline"
                                                            onClick={() => {
                                                                if (
                                                                    confirm(
                                                                        'Hapus data nilai ini?',
                                                                    )
                                                                ) {
                                                                    router.delete(
                                                                        `/grades/${g.id}`,
                                                                    );
                                                                }
                                                            }}
                                                        >
                                                            <Trash2 className="size-3.5 text-[#BE123C]" />
                                                        </Button>
                                                    </td>
                                                )}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
