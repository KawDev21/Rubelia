import { Head, useForm } from '@inertiajs/react';
import { LocateFixed, PenLine, Save } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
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
import { formatRupiah, levelBadgeClass } from '@/lib/rubelia';

type LevelItem = {
    id: number;
    name: string;
    slug: string;
    monthly_fee: number;
    default_mentor_fee: number;
};

type Props = {
    settings: {
        office_name: string;
        office_address: string;
        office_lat: string;
        office_lng: string;
        office_radius_meters: number;
        late_tolerance_minutes: number;
        max_class_switches_per_year: number;
        bank_name: string;
        bank_account_number: string;
        bank_account_holder: string;
        fonnte_token: string;
        evaluation_open: boolean;
        evaluation_year: number;
    };
    levels: LevelItem[];
};

export default function SystemSettings({ settings, levels }: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const form = useForm({
        ...settings,
        levels: levels.map((l) => ({
            id: l.id,
            name: l.name,
            slug: l.slug,
            monthly_fee: l.monthly_fee,
            default_mentor_fee: l.default_mentor_fee,
        })),
    });

    const captureCurrentLocation = () => {
        if (!navigator.geolocation) {
            toast.error('Browser tidak mendukung pembacaan lokasi GPS.');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                form.setData((prev) => ({
                    ...prev,
                    office_lat: pos.coords.latitude.toFixed(7),
                    office_lng: pos.coords.longitude.toFixed(7),
                }));
                toast.success(
                    'Titik koordinat Rubelia berhasil diambil dari posisi Anda saat ini.',
                );
            },
            () =>
                toast.error(
                    'Gagal membaca titik koordinat. Pastikan izin lokasi browser aktif.',
                ),
            { enableHighAccuracy: true },
        );
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        form.put('/system-settings', {
            preserveScroll: true,
            onSuccess: () => setIsModalOpen(false),
        });
    };

    return (
        <>
            <Head title="Pengaturan Sistem Rubelia" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Pengaturan Sistem & Tarif Rubelia
                        </h1>
                        <p className="mt-1 text-sm text-[#475569]">
                            Ringkasan harga SPP per jenjang, titik koordinat
                            lokasi Rubelia untuk absensi mentor per sesi,
                            rekening transfer, dan WhatsApp Fonnte.
                        </p>
                    </div>
                    <Button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="h-11 w-full shrink-0 gap-2 rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                    >
                        <PenLine className="size-4" />
                        <span>Edit Pengaturan Sistem</span>
                    </Button>
                </div>

                {/* RINGKASAN KONFIGURASI SISTEM (READ-ONLY) */}
                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            1. Tarif SPP Bulanan & Honor Dasar per Jenjang
                        </h2>
                        <div className="space-y-3">
                            {levels.map((lvl) => (
                                <div
                                    key={lvl.id}
                                    className="grid gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:grid-cols-3 sm:items-center"
                                >
                                    <div>
                                        <span
                                            className={`inline-block rounded-md border px-2.5 py-1 text-xs font-semibold ${levelBadgeClass(lvl.slug)}`}
                                        >
                                            {lvl.name}
                                        </span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#64748B]">
                                            SPP Bulanan
                                        </p>
                                        <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">
                                            {formatRupiah(lvl.monthly_fee)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-xs text-[#64748B]">
                                            Tarif Sesi Default
                                        </p>
                                        <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">
                                            {formatRupiah(
                                                lvl.default_mentor_fee,
                                            )}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            2. Titik Koordinat Rubelia (Absensi Mentor)
                        </h2>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3 sm:col-span-2">
                                <p className="text-xs text-[#64748B]">
                                    Nama & Alamat Instansi
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                                    {settings.office_name}
                                </p>
                                <p className="mt-0.5 text-xs text-[#475569]">
                                    {settings.office_address}
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                <p className="text-xs text-[#64748B]">
                                    Koordinat GPS (Lat, Lng)
                                </p>
                                <p className="mt-1 font-mono text-xs font-bold text-[#0F172A]">
                                    {settings.office_lat}, {settings.office_lng}
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                <p className="text-xs text-[#64748B]">
                                    Radius & Toleransi Telat
                                </p>
                                <p className="mt-1 font-mono text-xs font-bold text-[#0F172A]">
                                    {settings.office_radius_meters}m •{' '}
                                    {settings.late_tolerance_minutes} menit
                                </p>
                            </div>
                            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3 sm:col-span-2">
                                <p className="text-xs text-[#64748B]">
                                    Batas Pindah Kelas Murid per Tahun
                                </p>
                                <p className="mt-1 font-mono text-sm font-bold text-[#0F172A]">
                                    {settings.max_class_switches_per_year}x per
                                    tahun ajaran
                                </p>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            3. Rekening Pembayaran SPP Rubelia
                        </h2>
                        <div className="grid gap-3">
                            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                <p className="text-xs text-[#64748B]">
                                    Bank Tujuan
                                </p>
                                <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                                    {settings.bank_name}
                                </p>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                    <p className="text-xs text-[#64748B]">
                                        Nomor Rekening
                                    </p>
                                    <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">
                                        {settings.bank_account_number}
                                    </p>
                                </div>
                                <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                    <p className="text-xs text-[#64748B]">
                                        Atas Nama
                                    </p>
                                    <p className="mt-0.5 text-sm font-semibold text-[#0F172A]">
                                        {settings.bank_account_holder}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            4. WhatsApp Gateway (Fonnte) & Evaluasi Akhir Tahun
                        </h2>
                        <div className="grid gap-3">
                            <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                <p className="text-xs text-[#64748B]">
                                    Status API Token Fonnte
                                </p>
                                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                                    {settings.fonnte_token
                                        ? 'Token Perangkat Tersimpan'
                                        : 'Belum Diatur'}
                                </p>
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                    <p className="text-xs text-[#64748B]">
                                        Tahun Evaluasi Mentor
                                    </p>
                                    <p className="mt-0.5 font-mono text-sm font-bold text-[#0F172A]">
                                        {settings.evaluation_year}
                                    </p>
                                </div>
                                <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3">
                                    <p className="text-xs text-[#64748B]">
                                        Status Form Penilaian
                                    </p>
                                    <p className="mt-1">
                                        <span
                                            className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                settings.evaluation_open
                                                    ? 'bg-[#ECFDF5] text-[#047857]'
                                                    : 'bg-[#F1F5F9] text-[#475569]'
                                            }`}
                                        >
                                            {settings.evaluation_open
                                                ? 'Dibuka untuk Murid'
                                                : 'Ditutup'}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* MODAL POP-UP EDIT PENGATURAN SISTEM */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                    <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                        <DialogTitle className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                            Edit Pengaturan Sistem & Tarif Rubelia
                        </DialogTitle>
                        <DialogDescription className="text-xs text-[#64748B]">
                            Perbarui tarif SPP bulanan, titik koordinat lokasi
                            Rubelia, nomor rekening pembayaran, serta pengaturan
                            evaluasi tahunan.
                        </DialogDescription>
                    </DialogHeader>

                    <form
                        onSubmit={submit}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                            {/* 1. TARIF SPP & HONOR */}
                            <div className="space-y-3">
                                <h3 className="font-display text-base font-bold text-[#0F172A]">
                                    1. Tarif SPP Bulanan & Honor Dasar per
                                    Jenjang
                                </h3>
                                <div className="space-y-2.5">
                                    {form.data.levels.map((lvl, idx) => (
                                        <div
                                            key={lvl.id}
                                            className="grid gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:grid-cols-3 sm:items-center"
                                        >
                                            <div>
                                                <span
                                                    className={`inline-block rounded-md border px-2.5 py-1 text-xs font-semibold ${levelBadgeClass(lvl.slug)}`}
                                                >
                                                    {lvl.name}
                                                </span>
                                            </div>
                                            <div>
                                                <Label className="text-xs">
                                                    SPP Bulanan (Rp)
                                                </Label>
                                                <Input
                                                    type="number"
                                                    min={0}
                                                    value={lvl.monthly_fee}
                                                    onChange={(e) => {
                                                        const copy = [
                                                            ...form.data.levels,
                                                        ];
                                                        copy[idx] = {
                                                            ...copy[idx],
                                                            monthly_fee: Number(
                                                                e.target.value,
                                                            ),
                                                        };
                                                        form.setData(
                                                            'levels',
                                                            copy,
                                                        );
                                                    }}
                                                    className="mt-1 h-11 bg-white font-mono"
                                                />
                                            </div>
                                            <div>
                                                <Label className="text-xs">
                                                    Tarif Sesi Default (Rp)
                                                </Label>
                                                <Input
                                                    type="number"
                                                    min={0}
                                                    value={
                                                        lvl.default_mentor_fee
                                                    }
                                                    onChange={(e) => {
                                                        const copy = [
                                                            ...form.data.levels,
                                                        ];
                                                        copy[idx] = {
                                                            ...copy[idx],
                                                            default_mentor_fee:
                                                                Number(
                                                                    e.target
                                                                        .value,
                                                                ),
                                                        };
                                                        form.setData(
                                                            'levels',
                                                            copy,
                                                        );
                                                    }}
                                                    className="mt-1 h-11 bg-white font-mono"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* 2. TITIK KOORDINAT */}
                            <div className="space-y-3 border-t border-[#E2E8F0] pt-5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="font-display text-base font-bold text-[#0F172A]">
                                        2. Titik Koordinat Rubelia (Absensi
                                        Mentor)
                                    </h3>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={captureCurrentLocation}
                                        className="rounded-xl"
                                    >
                                        <LocateFixed className="mr-1.5 size-3.5" />
                                        Ambil Koordinat Saat Ini
                                    </Button>
                                </div>

                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <Label>Nama Instansi</Label>
                                        <Input
                                            value={form.data.office_name}
                                            onChange={(e) =>
                                                form.setData(
                                                    'office_name',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <Label>Alamat Gedung Rubelia</Label>
                                        <Input
                                            value={form.data.office_address}
                                            onChange={(e) =>
                                                form.setData(
                                                    'office_address',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl"
                                        />
                                    </div>
                                    <div>
                                        <Label>Latitude Rubelia</Label>
                                        <Input
                                            value={form.data.office_lat}
                                            onChange={(e) =>
                                                form.setData(
                                                    'office_lat',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                        <InputError
                                            message={form.errors.office_lat}
                                        />
                                    </div>
                                    <div>
                                        <Label>Longitude Rubelia</Label>
                                        <Input
                                            value={form.data.office_lng}
                                            onChange={(e) =>
                                                form.setData(
                                                    'office_lng',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                        <InputError
                                            message={form.errors.office_lng}
                                        />
                                    </div>
                                    <div>
                                        <Label>
                                            Radius Absen Mentor (Meter)
                                        </Label>
                                        <Input
                                            type="number"
                                            value={
                                                form.data.office_radius_meters
                                            }
                                            onChange={(e) =>
                                                form.setData(
                                                    'office_radius_meters',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div>
                                        <Label>
                                            Toleransi Keterlambatan (Menit)
                                        </Label>
                                        <Input
                                            type="number"
                                            value={
                                                form.data.late_tolerance_minutes
                                            }
                                            onChange={(e) =>
                                                form.setData(
                                                    'late_tolerance_minutes',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <Label>
                                            Batas Pindah Kelas Murid per Tahun
                                        </Label>
                                        <Input
                                            type="number"
                                            value={
                                                form.data
                                                    .max_class_switches_per_year
                                            }
                                            onChange={(e) =>
                                                form.setData(
                                                    'max_class_switches_per_year',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* 3. REKENING PEMBAYARAN */}
                            <div className="space-y-3 border-t border-[#E2E8F0] pt-5">
                                <h3 className="font-display text-base font-bold text-[#0F172A]">
                                    3. Rekening Pembayaran SPP Rubelia
                                </h3>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <div className="sm:col-span-2">
                                        <Label>Nama Bank</Label>
                                        <Input
                                            value={form.data.bank_name}
                                            onChange={(e) =>
                                                form.setData(
                                                    'bank_name',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl"
                                        />
                                    </div>
                                    <div>
                                        <Label>Nomor Rekening</Label>
                                        <Input
                                            value={
                                                form.data.bank_account_number
                                            }
                                            onChange={(e) =>
                                                form.setData(
                                                    'bank_account_number',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div>
                                        <Label>Atas Nama Rekening</Label>
                                        <Input
                                            value={
                                                form.data.bank_account_holder
                                            }
                                            onChange={(e) =>
                                                form.setData(
                                                    'bank_account_holder',
                                                    e.target.value,
                                                )
                                            }
                                            className="mt-1 h-11 rounded-xl"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* 4. WHATSAPP FONNTE & EVALUASI */}
                            <div className="space-y-3 border-t border-[#E2E8F0] pt-5">
                                <h3 className="font-display text-base font-bold text-[#0F172A]">
                                    4. WhatsApp Gateway (Fonnte) & Evaluasi
                                    Akhir Tahun
                                </h3>
                                <div className="grid gap-3">
                                    <div>
                                        <Label>
                                            API Token Fonnte (Notifikasi WA
                                            Otomatis saat Murid Alpha)
                                        </Label>
                                        <Input
                                            type="password"
                                            value={form.data.fonnte_token}
                                            onChange={(e) =>
                                                form.setData(
                                                    'fonnte_token',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Masukkan token perangkat dari dashboard fonnte.com"
                                            className="mt-1 h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <div>
                                            <Label>Tahun Evaluasi Mentor</Label>
                                            <Input
                                                type="number"
                                                value={
                                                    form.data.evaluation_year
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        'evaluation_year',
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="mt-1 h-11 rounded-xl font-mono"
                                            />
                                        </div>
                                        <div>
                                            <Label>
                                                Status Form Penilaian Mentor
                                                oleh Murid
                                            </Label>
                                            <select
                                                value={
                                                    form.data.evaluation_open
                                                        ? '1'
                                                        : '0'
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        'evaluation_open',
                                                        e.target.value === '1',
                                                    )
                                                }
                                                className="mt-1 h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                            >
                                                <option value="0">
                                                    Ditutup
                                                </option>
                                                <option value="1">
                                                    Dibuka untuk Murid
                                                </option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setIsModalOpen(false)}
                                className="h-11 rounded-xl border-[#CBD5E1] px-5 font-semibold text-[#0F172A]"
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
                                    : 'Simpan Semua Pengaturan'}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}
