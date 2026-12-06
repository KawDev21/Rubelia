import { Head, Link, router } from '@inertiajs/react';
import {
    CheckCircle2,
    ClipboardCheck,
    Clock,
    Download,
    FileSpreadsheet,
    LocateFixed,
    MapPinCheckInside,
    MapPinOff,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatDateId, formatRupiah } from '@/lib/rubelia';

type SessionCardItem = {
    study_class_id: number;
    class_name: string;
    level_name: string;
    room: string;
    session_number: number;
    start_time: string;
    end_time: string;
    students_count: number;
    mentor_name?: string;
    is_substitute: boolean;
    checked_in: boolean;
    checked_in_at?: string | null;
    distance_meters?: number | null;
    late_minutes: number;
    fee_amount: number;
};

type HistoryItem = {
    id: number;
    session_date: string;
    session_number: number;
    scheduled_start_time: string;
    checked_in_at: string;
    latitude: number;
    longitude: number;
    distance_meters: number;
    late_minutes: number;
    fee_amount: number;
    class_name: string;
    room: string;
    teacher_name: string;
    is_substitute: boolean;
};

type Props = {
    roleView: 'master' | 'admin' | 'mentor';
    date: string;
    dayLabel: string;
    geoConfig: {
        officeName: string;
        officeLat: number;
        officeLng: number;
        maxRadiusMeters: number;
        lateToleranceMinutes: number;
    };
    sessionCards: SessionCardItem[];
    history: HistoryItem[];
    errors?: Record<string, string>;
};

function calcDistanceMeters(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
): number {
    const R = 6371000;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
            Math.cos((lat2 * Math.PI) / 180) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
    return Math.round(
        R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a))),
    );
}

export default function MentorAttendanceIndex({
    roleView,
    date,
    dayLabel,
    geoConfig,
    sessionCards,
    history,
    errors,
}: Props) {
    const isMentor = roleView === 'mentor';

    const [gpsStatus, setGpsStatus] = useState<
        'idle' | 'loading' | 'ready' | 'error'
    >('idle');
    const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
        null,
    );
    const [liveDistance, setLiveDistance] = useState<number | null>(null);
    const [submittingClassId, setSubmittingClassId] = useState<number | null>(
        null,
    );

    const requestCoordinates = (silent = false) => {
        if (typeof navigator === 'undefined' || !navigator.geolocation) {
            setGpsStatus('error');
            if (!silent) {
                toast.error('Perangkat tidak mendukung pembacaan lokasi GPS.');
            }
            return;
        }

        setGpsStatus('loading');
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = Number(pos.coords.latitude.toFixed(7));
                const lng = Number(pos.coords.longitude.toFixed(7));
                const dist = calcDistanceMeters(
                    geoConfig.officeLat,
                    geoConfig.officeLng,
                    lat,
                    lng,
                );
                setCoords({ lat, lng });
                setLiveDistance(dist);
                setGpsStatus('ready');
            },
            () => {
                setGpsStatus('error');
                if (!silent) {
                    toast.error(
                        'Izin lokasi belum diaktifkan di browser Anda.',
                    );
                }
            },
            { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
        );
    };

    useEffect(() => {
        if (isMentor) {
            requestCoordinates(true);
        }
    }, [isMentor]);

    const handleCheckInSession = (studyClassId: number) => {
        if (!navigator.geolocation) {
            toast.error('Perangkat tidak mendukung pembacaan lokasi GPS.');
            return;
        }

        setSubmittingClassId(studyClassId);

        // Ambil koordinat segar setiap kali mentor menekan absen per sesi
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const lat = Number(pos.coords.latitude.toFixed(7));
                const lng = Number(pos.coords.longitude.toFixed(7));
                const dist = calcDistanceMeters(
                    geoConfig.officeLat,
                    geoConfig.officeLng,
                    lat,
                    lng,
                );
                setCoords({ lat, lng });
                setLiveDistance(dist);
                setGpsStatus('ready');

                router.post(
                    '/mentor-attendance',
                    {
                        study_class_id: studyClassId,
                        latitude: lat,
                        longitude: lng,
                    },
                    {
                        preserveScroll: true,
                        onFinish: () => setSubmittingClassId(null),
                    },
                );
            },
            () => {
                setSubmittingClassId(null);
                setGpsStatus('error');
                toast.error(
                    'Gagal membaca titik koordinat. Aktifkan lokasi GPS perangkat Anda.',
                );
            },
            { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 },
        );
    };

    const withinRadius =
        liveDistance !== null && liveDistance <= geoConfig.maxRadiusMeters;

    const checkedInCount = sessionCards.filter((c) => c.checked_in).length;

    return (
        <>
            <Head
                title={
                    isMentor
                        ? 'Absensi Kehadiran Mentor'
                        : 'Pantauan Absensi Mentor'
                }
            />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            {isMentor
                                ? 'Absensi Kehadiran Mentor per Sesi'
                                : 'Pantauan Absensi Koordinat Mentor per Sesi'}
                        </h1>
                        <p className="mt-1 text-sm text-[#475569]">
                            {isMentor
                                ? 'Setiap sesi mengajar wajib melakukan absensi mandiri di titik koordinat lokasi Rubelia.'
                                : 'Pantau kehadiran dan ketepatan waktu mentor di titik koordinat lokasi Rubelia pada setiap sesi.'}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/mentor-attendance/pdf">
                                <Download className="mr-1.5 size-4" />
                                Rekap PDF
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/mentor-attendance/excel">
                                <FileSpreadsheet className="mr-1.5 size-4" />
                                Rekap Excel
                            </a>
                        </Button>
                    </div>
                </div>

                {/* PANEL STATUS KOORDINAT MENTOR VS KOORDINAT RUBELIA */}
                {isMentor ? (
                    <section
                        className={`rounded-2xl border p-5 transition-colors sm:p-6 ${
                            gpsStatus === 'ready' && withinRadius
                                ? 'border-emerald-200 bg-[#ECFDF5]'
                                : gpsStatus === 'ready' && !withinRadius
                                  ? 'border-[#FECDD3] bg-[#FFF1F2]'
                                  : 'border-[#E2E8F0] bg-white'
                        }`}
                    >
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                            <div className="flex items-start gap-3.5">
                                <span
                                    className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                                        gpsStatus === 'ready' && withinRadius
                                            ? 'bg-[#047857] text-white'
                                            : gpsStatus === 'ready' &&
                                                !withinRadius
                                              ? 'bg-[#BE123C] text-white'
                                              : 'bg-[#0F172A] text-[#E2A829]'
                                    }`}
                                >
                                    {gpsStatus === 'ready' && withinRadius ? (
                                        <MapPinCheckInside className="size-5" />
                                    ) : gpsStatus === 'error' ||
                                      (gpsStatus === 'ready' &&
                                          !withinRadius) ? (
                                        <MapPinOff className="size-5" />
                                    ) : (
                                        <LocateFixed className="size-5" />
                                    )}
                                </span>

                                <div className="space-y-1">
                                    <p className="font-display text-base font-bold text-[#0F172A]">
                                        {gpsStatus === 'loading' &&
                                            'Mencocokkan koordinat perangkat Anda dengan lokasi Rubelia...'}
                                        {gpsStatus === 'idle' &&
                                            'Siap memeriksa titik koordinat lokasi Rubelia'}
                                        {gpsStatus === 'ready' &&
                                            withinRadius &&
                                            `Koordinat Sesuai Area ${geoConfig.officeName} (Jarak ${liveDistance}m / batas ${geoConfig.maxRadiusMeters}m)`}
                                        {gpsStatus === 'ready' &&
                                            !withinRadius &&
                                            `Di Luar Area ${geoConfig.officeName}: jarak ${liveDistance}m (maksimal ${geoConfig.maxRadiusMeters}m)`}
                                        {gpsStatus === 'error' &&
                                            'Izin lokasi belum aktif. Aktifkan GPS browser sebelum menekan tombol absen sesi.'}
                                    </p>

                                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[#475569]">
                                        <span>
                                            Koordinat Rubelia:{' '}
                                            <strong className="text-[#0F172A]">
                                                {geoConfig.officeLat.toFixed(6)}
                                                ,{' '}
                                                {geoConfig.officeLng.toFixed(6)}
                                            </strong>
                                        </span>
                                        {coords && (
                                            <span>
                                                Koordinat Anda:{' '}
                                                <strong className="text-[#0F172A]">
                                                    {coords.lat.toFixed(6)},{' '}
                                                    {coords.lng.toFixed(6)}
                                                </strong>
                                            </span>
                                        )}
                                        <span>
                                            Toleransi Telat:{' '}
                                            <strong className="text-[#0F172A]">
                                                {geoConfig.lateToleranceMinutes}{' '}
                                                menit
                                            </strong>
                                        </span>
                                    </div>

                                    <InputError message={errors?.latitude} />
                                    <InputError
                                        message={errors?.study_class_id}
                                    />
                                </div>
                            </div>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => requestCoordinates(false)}
                                disabled={gpsStatus === 'loading'}
                                className="h-11 shrink-0 rounded-xl border-[#CBD5E1] bg-white px-4 font-semibold text-[#0F172A]"
                            >
                                <LocateFixed className="mr-1.5 size-4" />
                                Perbarui Koordinat Saya
                            </Button>
                        </div>
                    </section>
                ) : (
                    /* Filter Tanggal untuk Admin / Owner */
                    <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:flex-row sm:items-end sm:p-5">
                        <div className="space-y-1">
                            <p className="text-xs font-semibold tracking-wide text-[#64748B] uppercase">
                                Titik Acuan Koordinat {geoConfig.officeName}
                            </p>
                            <p className="font-mono text-sm font-semibold text-[#0F172A]">
                                {geoConfig.officeLat.toFixed(6)},{' '}
                                {geoConfig.officeLng.toFixed(6)} • Radius Valid:{' '}
                                {geoConfig.maxRadiusMeters}m
                            </p>
                        </div>
                        <div className="w-full sm:w-52">
                            <Label htmlFor="filter_date">Tanggal Sesi</Label>
                            <Input
                                id="filter_date"
                                type="date"
                                value={date}
                                onChange={(e) =>
                                    router.get(
                                        '/mentor-attendance',
                                        { date: e.target.value },
                                        { preserveState: true },
                                    )
                                }
                                className="mt-1 h-11 rounded-xl font-mono"
                            />
                        </div>
                    </section>
                )}

                {/* DAFTAR SESI HARI INI (WAJIB ABSEN DI SETIAP SESI) */}
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.06)] sm:p-6">
                    <div className="mb-5 flex flex-col justify-between gap-2 border-b border-[#F1F5F9] pb-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                {isMentor
                                    ? `Daftar Sesi Mengajar Anda Hari Ini (${dayLabel})`
                                    : `Status Absensi Sesi Kelas (${dayLabel})`}
                            </h2>
                            <p className="text-xs text-[#64748B]">
                                {isMentor
                                    ? 'Bila Anda mengajar lebih dari 1 sesi hari ini, lakukan absensi pada masing-masing kartu sesi.'
                                    : 'Setiap kartu merepresentasikan 1 sesi kelas yang wajib diabsen terpisah oleh mentor pengajar.'}
                            </p>
                        </div>

                        <span className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-[#0F172A] px-3.5 py-1.5 font-mono text-xs font-bold text-[#E2A829]">
                            Terabsen: {checkedInCount} / {sessionCards.length}{' '}
                            Sesi
                        </span>
                    </div>

                    {sessionCards.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-8 text-center text-sm text-[#64748B]">
                            Tidak ada jadwal sesi mengajar yang aktif pada hari{' '}
                            {dayLabel}.
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                            {sessionCards.map((item) => {
                                const busy =
                                    submittingClassId === item.study_class_id;

                                return (
                                    <div
                                        key={item.study_class_id}
                                        className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-all ${
                                            item.checked_in
                                                ? 'border-emerald-200 bg-[#ECFDF5]/55'
                                                : 'border-[#E2E8F0] bg-[#F8FAFC]/60'
                                        }`}
                                    >
                                        <div className="space-y-2.5">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-bold text-[#E2A829]">
                                                        Sesi{' '}
                                                        {item.session_number}
                                                    </span>
                                                    <span className="rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-semibold text-[#334155]">
                                                        {item.level_name}
                                                    </span>
                                                    {item.is_substitute && (
                                                        <span className="rounded-lg bg-[#FEF9C3] px-2.5 py-1 text-xs font-semibold text-[#713F12]">
                                                            Sesi Pengganti
                                                        </span>
                                                    )}
                                                </div>

                                                {item.checked_in ? (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-bold text-[#047857]">
                                                        <CheckCircle2 className="size-3.5" />
                                                        Sudah Absen
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-2.5 py-1 text-xs font-bold text-[#B45309]">
                                                        <span className="size-2 animate-pulse rounded-full bg-[#D97706]" />
                                                        Belum Absen
                                                    </span>
                                                )}
                                            </div>

                                            <div>
                                                <h3 className="font-display text-base font-bold text-[#0F172A]">
                                                    {item.class_name}
                                                </h3>
                                                <p className="mt-0.5 font-mono text-xs text-[#475569]">
                                                    Jam {item.start_time} -{' '}
                                                    {item.end_time} •{' '}
                                                    {item.room} •{' '}
                                                    {item.students_count} murid
                                                </p>
                                                {!isMentor &&
                                                    item.mentor_name && (
                                                        <p className="mt-1 text-xs text-[#334155]">
                                                            Pengajar:{' '}
                                                            <strong>
                                                                {
                                                                    item.mentor_name
                                                                }
                                                            </strong>
                                                        </p>
                                                    )}
                                            </div>

                                            {item.checked_in && (
                                                <div className="rounded-xl border border-emerald-200/80 bg-white px-3.5 py-2.5 font-mono text-xs text-[#047857]">
                                                    Absen pukul{' '}
                                                    <strong>
                                                        {item.checked_in_at}
                                                    </strong>{' '}
                                                    • Jarak{' '}
                                                    {item.distance_meters}m dari
                                                    Rubelia
                                                    {item.late_minutes > 0 ? (
                                                        <span className="ml-1.5 font-bold text-[#BE123C]">
                                                            (Telat{' '}
                                                            {item.late_minutes}{' '}
                                                            menit)
                                                        </span>
                                                    ) : (
                                                        <span className="ml-1.5 font-bold">
                                                            (Tepat Waktu)
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        {isMentor && (
                                            <div className="flex flex-col gap-2 border-t border-[#E2E8F0]/80 pt-3 sm:flex-row">
                                                {!item.checked_in ? (
                                                    <Button
                                                        type="button"
                                                        disabled={busy}
                                                        onClick={() =>
                                                            handleCheckInSession(
                                                                item.study_class_id,
                                                            )
                                                        }
                                                        className="h-11 flex-1 gap-2 rounded-xl bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                                    >
                                                        <MapPinCheckInside className="size-4" />
                                                        <span>
                                                            {busy
                                                                ? 'Memverifikasi Koordinat...'
                                                                : `Absen Hadir Sesi ${item.session_number}`}
                                                        </span>
                                                    </Button>
                                                ) : (
                                                    <div className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3 text-xs font-semibold text-[#047857]">
                                                        <CheckCircle2 className="size-4" />
                                                        <span>
                                                            Kehadiran Sesi{' '}
                                                            {
                                                                item.session_number
                                                            }{' '}
                                                            Tercatat
                                                        </span>
                                                    </div>
                                                )}

                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    className="h-11 rounded-xl border-[#CBD5E1] bg-white font-semibold text-[#0F172A]"
                                                >
                                                    <Link
                                                        href={`/attendance?class_id=${item.study_class_id}`}
                                                    >
                                                        <ClipboardCheck className="mr-1.5 size-4" />
                                                        Absen Murid
                                                    </Link>
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* RIWAYAT ABSENSI KOORDINAT MENTOR PER SESI */}
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <div className="mb-4 flex items-center gap-2">
                        <Clock className="size-4.5 text-[#CA8A04]" />
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            Riwayat Absensi Kehadiran Sesi Mentor
                        </h2>
                    </div>

                    {history.length === 0 ? (
                        <p className="py-6 text-center text-sm text-[#64748B]">
                            Belum ada riwayat absensi sesi mentor yang tercatat.
                        </p>
                    ) : (
                        <>
                            <div className="space-y-3 md:hidden">
                                {history.map((h) => (
                                    <div
                                        key={h.id}
                                        className="space-y-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-xs"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="font-semibold text-[#0F172A]">
                                                Sesi {h.session_number} —{' '}
                                                {h.class_name}
                                            </span>
                                            {h.late_minutes > 0 ? (
                                                <span className="rounded bg-[#FFF1F2] px-2 py-0.5 font-mono font-bold text-[#BE123C]">
                                                    Telat {h.late_minutes}m
                                                </span>
                                            ) : (
                                                <span className="rounded bg-[#ECFDF5] px-2 py-0.5 font-mono font-bold text-[#047857]">
                                                    Tepat Waktu
                                                </span>
                                            )}
                                        </div>
                                        {!isMentor && (
                                            <p className="text-[#334155]">
                                                Mentor:{' '}
                                                <strong>
                                                    {h.teacher_name}
                                                </strong>
                                            </p>
                                        )}
                                        <p className="font-mono text-[#475569]">
                                            {formatDateId(h.session_date)} • Jam{' '}
                                            {h.checked_in_at} • Jarak{' '}
                                            {h.distance_meters}m
                                        </p>
                                        <p className="font-mono font-semibold text-[#0F172A]">
                                            Fee Sesi:{' '}
                                            {formatRupiah(h.fee_amount)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <thead>
                                        <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#475569] uppercase">
                                            <th className="px-3 py-2.5">
                                                Tanggal
                                            </th>
                                            <th className="px-3 py-2.5">
                                                Sesi & Kelas
                                            </th>
                                            {!isMentor && (
                                                <th className="px-3 py-2.5">
                                                    Mentor
                                                </th>
                                            )}
                                            <th className="px-3 py-2.5">
                                                Jam Absen
                                            </th>
                                            <th className="px-3 py-2.5">
                                                Koordinat & Jarak
                                            </th>
                                            <th className="px-3 py-2.5 text-right">
                                                Fee Sesi
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[#F1F5F9]">
                                        {history.map((h) => (
                                            <tr key={h.id}>
                                                <td className="px-3 py-3 font-mono text-xs">
                                                    {formatDateId(
                                                        h.session_date,
                                                    )}
                                                </td>
                                                <td className="px-3 py-3 font-semibold text-[#0F172A]">
                                                    Sesi {h.session_number} —{' '}
                                                    {h.class_name}
                                                    {h.is_substitute && (
                                                        <span className="ml-1.5 rounded bg-[#FEF9C3] px-1.5 py-0.5 text-[11px] font-semibold text-[#713F12]">
                                                            Pengganti
                                                        </span>
                                                    )}
                                                </td>
                                                {!isMentor && (
                                                    <td className="px-3 py-3">
                                                        {h.teacher_name}
                                                    </td>
                                                )}
                                                <td className="px-3 py-3 font-mono text-xs">
                                                    {h.checked_in_at}
                                                    {h.late_minutes > 0 ? (
                                                        <span className="ml-1.5 rounded bg-[#FFF1F2] px-1.5 py-0.5 font-bold text-[#BE123C]">
                                                            Telat{' '}
                                                            {h.late_minutes}m
                                                        </span>
                                                    ) : (
                                                        <span className="ml-1.5 rounded bg-[#ECFDF5] px-1.5 py-0.5 font-bold text-[#047857]">
                                                            Tepat
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-3 py-3 font-mono text-xs text-[#475569]">
                                                    {h.distance_meters}m dari
                                                    Rubelia
                                                </td>
                                                <td className="px-3 py-3 text-right font-mono text-xs font-bold text-[#0F172A]">
                                                    {formatRupiah(h.fee_amount)}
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
