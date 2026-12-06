import { Head, router, useForm } from '@inertiajs/react';
import { CalendarPlus, Edit3 } from 'lucide-react';
import { useState } from 'react';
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
import { levelBadgeClass } from '@/lib/rubelia';

const ALL_DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

type ClassItem = {
    id: number;
    name: string;
    education_level_id: number;
    level_name: string;
    level_slug: string;
    mentor_id?: number | null;
    mentor_name: string;
    days: string[];
    session_number: number;
    start_time: string;
    end_time: string;
    room?: string;
    quota: number;
    enrolled_count: number;
    remaining_quota: number;
    is_active: boolean;
};

type Props = {
    classes: ClassItem[];
    levels: { id: number; name: string; slug: string }[];
    mentors: { id: number; name: string }[];
    canManage: boolean;
    filters: { level_id: string };
};

export default function ClassesIndex({
    classes,
    levels,
    mentors,
    canManage,
    filters,
}: Props) {
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState<ClassItem | null>(null);

    const form = useForm({
        education_level_id: levels[0]?.id ?? 1,
        mentor_id: '' as string | number,
        name: '',
        days: ['Senin', 'Rabu', 'Jumat'] as string[],
        session_number: 1,
        start_time: '14:00',
        end_time: '15:30',
        room: 'Ruang R-01',
        quota: 12,
        is_active: true,
    });

    const toggleDay = (day: string) => {
        const exists = form.data.days.includes(day);
        form.setData(
            'days',
            exists
                ? form.data.days.filter((d) => d !== day)
                : [...form.data.days, day],
        );
    };

    const openCreateModal = () => {
        setEditing(null);
        form.setData({
            education_level_id: levels[0]?.id ?? 1,
            mentor_id: '',
            name: '',
            days: ['Senin', 'Rabu', 'Jumat'],
            session_number: 1,
            start_time: '14:00',
            end_time: '15:30',
            room: 'Ruang R-01',
            quota: 12,
            is_active: true,
        });
        setModalOpen(true);
    };

    const startEdit = (cls: ClassItem) => {
        setEditing(cls);
        form.setData({
            education_level_id: cls.education_level_id,
            mentor_id: cls.mentor_id ?? '',
            name: cls.name,
            days: cls.days,
            session_number: cls.session_number,
            start_time: cls.start_time,
            end_time: cls.end_time,
            room: cls.room ?? 'Ruang R-01',
            quota: cls.quota,
            is_active: cls.is_active,
        });
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setEditing(null);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload = {
            ...form.data,
            mentor_id:
                form.data.mentor_id === '' ? null : Number(form.data.mentor_id),
        };

        if (editing) {
            router.put(`/classes/${editing.id}`, payload, {
                preserveScroll: true,
                onSuccess: () => closeModal(),
            });
        } else {
            router.post('/classes', payload, {
                preserveScroll: true,
                onSuccess: () => closeModal(),
            });
        }
    };

    return (
        <>
            <Head title="Jadwal & Kelas Rubelia" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Jadwal Kelas & Sesi Belajar (Sesi 1 - 7)
                        </h1>
                        <p className="mt-1 text-sm text-[#475569]">
                            Pengaturan kelas berdasarkan jenjang, mentor
                            pengajar, jadwal hari/jam sesi, serta sisa slot
                            kuota murid.
                        </p>
                    </div>

                    {canManage && (
                        <Button
                            type="button"
                            onClick={openCreateModal}
                            className="h-11 w-full rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                        >
                            <CalendarPlus className="mr-1.5 size-4" />
                            Buat Jadwal Kelas Baru
                        </Button>
                    )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                    <button
                        type="button"
                        onClick={() =>
                            router.get('/classes', {}, { preserveState: true })
                        }
                        className={`h-11 rounded-lg px-3 text-xs font-semibold ${
                            filters.level_id === ''
                                ? 'bg-[#0F172A] text-white'
                                : 'border border-[#E2E8F0] bg-white text-[#475569]'
                        }`}
                    >
                        Semua Jenjang
                    </button>
                    {levels.map((lvl) => (
                        <button
                            key={lvl.id}
                            type="button"
                            onClick={() =>
                                router.get(
                                    '/classes',
                                    { level_id: lvl.id },
                                    { preserveState: true },
                                )
                            }
                            className={`h-11 rounded-lg px-3 text-xs font-semibold ${
                                filters.level_id === String(lvl.id)
                                    ? 'bg-[#0F172A] text-white'
                                    : 'border border-[#E2E8F0] bg-white text-[#475569]'
                            }`}
                        >
                            {lvl.name}
                        </button>
                    ))}
                </div>

                {/* MODAL BUAT / EDIT JADWAL KELAS */}
                <Dialog
                    open={modalOpen}
                    onOpenChange={(open) => {
                        if (!open) closeModal();
                    }}
                >
                    <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-xl flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                {editing
                                    ? `Edit Kelas: ${editing.name}`
                                    : 'Buat Jadwal Kelas Baru'}
                            </DialogTitle>
                            <DialogDescription className="text-xs text-[#64748B]">
                                Tentukan jenjang, mentor pengajar, hari
                                pertemuan, urutan sesi, jam belajar, serta kuota
                                kelas.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={submit}
                            className="flex min-h-0 flex-1 flex-col"
                        >
                            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                                <div className="grid gap-3.5 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label>Jenjang Pendidikan</Label>
                                        <select
                                            value={form.data.education_level_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    'education_level_id',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            {levels.map((l) => (
                                                <option key={l.id} value={l.id}>
                                                    {l.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Mentor Pengajar</Label>
                                        <select
                                            value={form.data.mentor_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    'mentor_id',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="">
                                                -- Pilih Mentor --
                                            </option>
                                            {mentors.map((m) => (
                                                <option key={m.id} value={m.id}>
                                                    {m.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label>Nama Kelas</Label>
                                    <Input
                                        value={form.data.name}
                                        onChange={(e) =>
                                            form.setData('name', e.target.value)
                                        }
                                        placeholder="Contoh: SMP Reguler B - Sesi 4"
                                        required
                                        className="h-11 rounded-xl"
                                    />
                                    <InputError message={form.errors.name} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label>Hari Pertemuan</Label>
                                    <div className="grid grid-cols-3 gap-1.5">
                                        {ALL_DAYS.map((day) => {
                                            const selected =
                                                form.data.days.includes(day);
                                            return (
                                                <button
                                                    key={day}
                                                    type="button"
                                                    onClick={() =>
                                                        toggleDay(day)
                                                    }
                                                    className={`h-11 rounded-xl border text-xs font-semibold transition-colors ${
                                                        selected
                                                            ? 'border-[#0F172A] bg-[#0F172A] text-[#E2A829]'
                                                            : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]'
                                                    }`}
                                                >
                                                    {day}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <InputError message={form.errors.days} />
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="grid gap-1.5">
                                        <Label>Urutan Sesi (1-7)</Label>
                                        <select
                                            value={form.data.session_number}
                                            onChange={(e) =>
                                                form.setData(
                                                    'session_number',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 font-mono text-sm"
                                        >
                                            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                                                <option key={n} value={n}>
                                                    Sesi {n}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Kuota Maksimal</Label>
                                        <Input
                                            type="number"
                                            min={1}
                                            max={100}
                                            value={form.data.quota}
                                            onChange={(e) =>
                                                form.setData(
                                                    'quota',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="grid gap-1.5">
                                        <Label>Jam Mulai</Label>
                                        <Input
                                            type="time"
                                            value={form.data.start_time}
                                            onChange={(e) =>
                                                form.setData(
                                                    'start_time',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Jam Selesai</Label>
                                        <Input
                                            type="time"
                                            value={form.data.end_time}
                                            onChange={(e) =>
                                                form.setData(
                                                    'end_time',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-3.5 sm:grid-cols-2">
                                    <div
                                        className={`grid gap-1.5 ${editing ? '' : 'sm:col-span-2'}`}
                                    >
                                        <Label>Ruang Belajar</Label>
                                        <Input
                                            value={form.data.room}
                                            onChange={(e) =>
                                                form.setData(
                                                    'room',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Contoh: Ruang R-01 / Lantai 2"
                                            className="h-11 rounded-xl"
                                        />
                                    </div>

                                    {editing && (
                                        <div className="grid gap-1.5">
                                            <Label>Status Kelas</Label>
                                            <select
                                                value={
                                                    form.data.is_active
                                                        ? '1'
                                                        : '0'
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        'is_active',
                                                        e.target.value === '1',
                                                    )
                                                }
                                                className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                            >
                                                <option value="1">Aktif</option>
                                                <option value="0">
                                                    Nonaktif
                                                </option>
                                            </select>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                    onClick={closeModal}
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    <CalendarPlus className="mr-1.5 size-4" />
                                    {editing
                                        ? 'Simpan Perubahan'
                                        : 'Tambah Kelas'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                <div className="grid gap-3 md:grid-cols-2">
                    {classes.length === 0 ? (
                        <div className="col-span-full rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center text-sm text-[#64748B]">
                            Belum ada jadwal kelas untuk filter jenjang ini.
                        </div>
                    ) : (
                        classes.map((cls) => (
                            <div
                                key={cls.id}
                                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5"
                            >
                                <div className="min-w-0 space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span
                                            className={`rounded-md border px-2.5 py-0.5 text-xs font-semibold ${levelBadgeClass(cls.level_slug)}`}
                                        >
                                            {cls.level_name}
                                        </span>
                                        <span className="rounded bg-[#0F172A] px-2 py-0.5 font-mono text-xs font-semibold text-[#E2A829]">
                                            Sesi {cls.session_number}
                                        </span>
                                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                                            {cls.name}
                                        </h3>
                                        {!cls.is_active && (
                                            <span className="rounded bg-[#FFF1F2] px-2 py-0.5 text-xs font-semibold text-[#BE123C]">
                                                Nonaktif
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs leading-relaxed text-[#475569]">
                                        Hari:{' '}
                                        <strong>{cls.days.join(', ')}</strong> •
                                        Jam:{' '}
                                        <span className="font-mono font-semibold text-[#0F172A]">
                                            {cls.start_time} - {cls.end_time}
                                        </span>{' '}
                                        • Mentor:{' '}
                                        <strong>{cls.mentor_name}</strong> •
                                        Ruang:{' '}
                                        <strong>
                                            {cls.room ?? 'Ruang Utama'}
                                        </strong>
                                    </p>
                                </div>

                                <div className="flex items-center justify-between gap-4 border-t border-[#F1F5F9] pt-3">
                                    <div>
                                        <p className="font-mono text-sm font-bold text-[#0F172A]">
                                            {cls.enrolled_count} / {cls.quota}{' '}
                                            murid
                                        </p>
                                        <p
                                            className={`text-xs font-semibold ${
                                                cls.remaining_quota > 0
                                                    ? 'text-[#047857]'
                                                    : 'text-[#BE123C]'
                                            }`}
                                        >
                                            {cls.remaining_quota > 0
                                                ? `Sisa ${cls.remaining_quota} slot`
                                                : 'Kuota Penuh'}
                                        </p>
                                    </div>

                                    {canManage && (
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            className="h-11 rounded-xl px-3.5"
                                            onClick={() => startEdit(cls)}
                                        >
                                            <Edit3 className="mr-1.5 size-3.5" />
                                            Edit
                                        </Button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
