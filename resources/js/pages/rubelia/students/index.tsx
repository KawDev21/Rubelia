import { Head, Link, router, useForm } from '@inertiajs/react';
import {
    Copy,
    Download,
    Edit3,
    FileSpreadsheet,
    GraduationCap,
    HeartHandshake,
    KeyRound,
    MapPin,
    RotateCcw,
    Search,
    Upload,
    UserCheck,
    UserPlus,
} from 'lucide-react';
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

type StudentItem = {
    id: number;
    user_id: number;
    student_code: string;
    name: string;
    email: string;
    gender?: string | null;
    religion?: string | null;
    birth_place?: string | null;
    birth_date?: string | null;
    street_address?: string | null;
    village?: string | null;
    district?: string | null;
    postal_code?: string | null;
    student_phone?: string | null;
    student_email?: string | null;
    is_active: boolean;
    education_level_id: number;
    level_name: string;
    level_slug: string;
    guardian_name: string;
    guardian_phone: string;
    school_name?: string | null;
    address?: string | null;
    enrolled_at: string;
    active_class_id?: number | null;
    active_class_name?: string | null;
    active_class_schedule: string;
};

type ClassOption = {
    id: number;
    education_level_id: number;
    name: string;
    mentor_name: string;
    days: string[];
    session_number: number;
    start_time: string;
    end_time: string;
    quota: number;
    enrolled_count: number;
    remaining_quota: number;
};

type PaginatedStudents = {
    data: StudentItem[];
    current_page: number;
    last_page: number;
    total: number;
    links: { url: string | null; label: string; active: boolean }[];
};

type Props = {
    students: PaginatedStudents;
    levels: { id: number; name: string; slug: string; monthly_fee: number }[];
    classes: ClassOption[];
    filters: { search: string; level_id: string; class_id: string };
    createdStudentCredentials?: {
        student_code: string;
        name: string;
        guardian_name: string;
        email: string;
        display_email: string;
        password: string;
        class_name: string;
        paid_amount: number;
        invoice_number: string;
    } | null;
};

const RELIGION_OPTIONS = [
    'Islam',
    'Kristen Protestan',
    'Katolik',
    'Hindu',
    'Buddha',
    'Konghucu',
];

export default function StudentsIndex({
    students,
    levels,
    classes,
    filters,
    createdStudentCredentials,
}: Props) {
    const [showRegisterModal, setShowRegisterModal] = useState(() => {
        if (typeof window === 'undefined') return false;
        return (
            new URLSearchParams(window.location.search).get('register') === '1'
        );
    });
    const [showImportBox, setShowImportBox] = useState(false);
    const [editing, setEditing] = useState<StudentItem | null>(null);
    const [search, setSearch] = useState(filters.search);

    const firstLevelId = levels[0]?.id ?? 1;
    const initialAvailableClasses = classes.filter(
        (c) => c.education_level_id === firstLevelId && c.remaining_quota > 0,
    );

    const regForm = useForm({
        name: '',
        gender: 'Laki-laki',
        religion: 'Islam',
        birth_place: '',
        birth_date: '',
        education_level_id: firstLevelId,
        study_class_id: initialAvailableClasses[0]?.id ?? ('' as number | ''),
        street_address: '',
        village: '',
        district: '',
        postal_code: '',
        student_phone: '',
        student_email: '',
        guardian_name: '',
        guardian_phone: '',
    });

    const editForm = useForm({
        name: '',
        gender: '',
        religion: '',
        birth_place: '',
        birth_date: '',
        education_level_id: firstLevelId,
        study_class_id: '' as number | '',
        street_address: '',
        village: '',
        district: '',
        postal_code: '',
        student_phone: '',
        student_email: '',
        guardian_name: '',
        guardian_phone: '',
        is_active: true,
    });

    const importForm = useForm<{ file: File | null }>({
        file: null,
    });

    const selectedLevelObj = levels.find(
        (l) => l.id === Number(regForm.data.education_level_id),
    );
    const filteredClassesForReg = classes.filter(
        (c) =>
            c.education_level_id === Number(regForm.data.education_level_id) &&
            c.remaining_quota > 0,
    );

    const handleLevelChangeOnReg = (newLevelId: number) => {
        const nextClasses = classes.filter(
            (c) => c.education_level_id === newLevelId && c.remaining_quota > 0,
        );
        regForm.setData((prev) => ({
            ...prev,
            education_level_id: newLevelId,
            study_class_id: nextClasses[0]?.id ?? '',
        }));
    };

    const submitRegistration = (e: React.FormEvent) => {
        e.preventDefault();
        regForm.post('/students', {
            preserveScroll: true,
            onSuccess: () => {
                regForm.reset(
                    'name',
                    'birth_place',
                    'birth_date',
                    'street_address',
                    'village',
                    'district',
                    'postal_code',
                    'student_phone',
                    'student_email',
                    'guardian_name',
                    'guardian_phone',
                );
                setShowRegisterModal(false);
            },
        });
    };

    const startEdit = (s: StudentItem) => {
        setEditing(s);
        editForm.setData({
            name: s.name,
            gender: s.gender ?? '',
            religion: s.religion ?? '',
            birth_place: s.birth_place ?? '',
            birth_date: s.birth_date ?? '',
            education_level_id: s.education_level_id,
            study_class_id: s.active_class_id ?? '',
            street_address: s.street_address ?? '',
            village: s.village ?? '',
            district: s.district ?? '',
            postal_code: s.postal_code ?? '',
            student_phone: s.student_phone ?? '',
            student_email: s.student_email ?? '',
            guardian_name: s.guardian_name,
            guardian_phone: s.guardian_phone,
            is_active: s.is_active,
        });
    };

    const submitEdit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editing) return;
        editForm.put(`/students/${editing.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        });
    };

    const submitImport = (e: React.FormEvent) => {
        e.preventDefault();
        importForm.post('/students/import', {
            forceFormData: true,
            onSuccess: () => {
                importForm.reset();
                setShowImportBox(false);
            },
        });
    };

    return (
        <>
            <Head title="Pendaftaran & Data Murid" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Pendaftaran & Direktori Murid ({students.total}{' '}
                            Murid)
                        </h1>
                        <p className="mt-1 text-sm text-[#475569]">
                            Pendaftaran murid baru otomatis melunasi SPP bulan
                            pertama dan men-generate email{' '}
                            <span className="font-mono font-medium text-[#0F172A]">
                                R[yy][mm][urut]@rubelia.com
                            </span>
                            .
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap">
                        <Button
                            type="button"
                            onClick={() => setShowRegisterModal(true)}
                            className="col-span-3 h-11 rounded-xl bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                        >
                            <UserPlus className="mr-1.5 size-4" />
                            Daftar Murid Baru
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            className="h-11 rounded-xl"
                            onClick={() => setShowImportBox((v) => !v)}
                        >
                            <Upload className="mr-1.5 size-4" />
                            <span className="truncate">Import</span>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/students/excel">
                                <FileSpreadsheet className="mr-1.5 size-4" />
                                Excel
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href="/exports/students/pdf">
                                <Download className="mr-1.5 size-4" />
                                PDF
                            </a>
                        </Button>
                    </div>
                </div>

                {createdStudentCredentials && (
                    <div className="rounded-2xl border-2 border-[#E2A829] bg-[#FEF9C3] p-5">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                            <div className="min-w-0 space-y-1">
                                <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F172A] px-2.5 py-0.5 text-xs font-semibold text-[#E2A829]">
                                    <KeyRound className="size-3.5" />
                                    Kartu Akun Murid & Wali Murid
                                </span>
                                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                                    {createdStudentCredentials.name} (
                                    {createdStudentCredentials.student_code})
                                </h2>
                                <p className="font-mono text-sm break-all text-[#0F172A]">
                                    Email Login:{' '}
                                    <strong>
                                        {
                                            createdStudentCredentials.display_email
                                        }
                                    </strong>{' '}
                                    • Password Awal:{' '}
                                    <strong>
                                        {createdStudentCredentials.password}
                                    </strong>
                                </p>
                                <p className="text-xs text-[#713F12]">
                                    Kelas:{' '}
                                    <strong>
                                        {createdStudentCredentials.class_name}
                                    </strong>{' '}
                                    • Wali:{' '}
                                    <strong>
                                        {
                                            createdStudentCredentials.guardian_name
                                        }
                                    </strong>
                                    {createdStudentCredentials.paid_amount >
                                        0 &&
                                        ` • SPP Bulan Pertama Lunas: ${formatRupiah(createdStudentCredentials.paid_amount)}`}
                                </p>
                            </div>
                            <Button
                                type="button"
                                onClick={() => {
                                    void navigator.clipboard.writeText(
                                        `Akun Rubelia - ${createdStudentCredentials.name}\nEmail: ${createdStudentCredentials.display_email}\nPassword: ${createdStudentCredentials.password}`,
                                    );
                                    toast.success(
                                        'Kredensial akun murid berhasil disalin untuk dikirim ke Wali Murid.',
                                    );
                                }}
                                className="h-11 w-full shrink-0 rounded-xl bg-[#0F172A] text-white hover:bg-[#1E293B] sm:w-auto"
                            >
                                <Copy className="mr-1.5 size-4" />
                                Salin Data Login
                            </Button>
                        </div>
                    </div>
                )}

                <Dialog open={showImportBox} onOpenChange={setShowImportBox}>
                    <DialogContent className="w-[calc(100%-1.5rem)] max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                Import Massal Data Murid (.xlsx)
                            </DialogTitle>
                            <DialogDescription className="text-xs leading-relaxed text-[#64748B]">
                                Unggah file Excel sesuai template untuk
                                mendaftarkan banyak murid sekaligus. Email &
                                password tanggal lahir dibuat otomatis.
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={submitImport}>
                            <div className="space-y-4 px-5 py-5 sm:px-6">
                                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5">
                                    <p className="text-xs text-[#475569]">
                                        Belum memiliki format kolom yang sesuai?
                                    </p>
                                    <Button
                                        asChild
                                        variant="outline"
                                        size="sm"
                                        className="mt-2 h-11 rounded-xl bg-white"
                                    >
                                        <a href="/students/import-template">
                                            <Download className="mr-1.5 size-3.5" />
                                            Unduh Template Excel
                                        </a>
                                    </Button>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="import_xlsx">
                                        Pilih File Excel (.xlsx)
                                    </Label>
                                    <Input
                                        id="import_xlsx"
                                        type="file"
                                        accept=".xlsx"
                                        onChange={(e) =>
                                            importForm.setData(
                                                'file',
                                                e.target.files?.[0] ?? null,
                                            )
                                        }
                                        required
                                        className="h-11 rounded-xl"
                                    />
                                    <InputError
                                        message={importForm.errors.file}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowImportBox(false)}
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={importForm.processing}
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    {importForm.processing
                                        ? 'Mengimpor...'
                                        : 'Mulai Import'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* ==================== MODAL FORM PENDAFTARAN MURID BARU ==================== */}
                <Dialog
                    open={showRegisterModal}
                    onOpenChange={setShowRegisterModal}
                >
                    <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-7 sm:py-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <DialogTitle className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                                    Form Pendaftaran Murid Baru
                                </DialogTitle>
                                <span className="rounded-xl bg-[#FEF9C3] px-3 py-1 font-mono text-xs font-bold text-[#0F172A]">
                                    SPP Awal:{' '}
                                    {formatRupiah(
                                        selectedLevelObj?.monthly_fee ?? 0,
                                    )}
                                </span>
                            </div>
                            <DialogDescription className="text-xs leading-relaxed text-[#64748B]">
                                Lengkapi biodata murid, alamat tempat tinggal,
                                dan biodata wali murid. Email akun resmi serta
                                password tanggal lahir akan dibuat otomatis.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={submitRegistration}
                            className="flex min-h-0 flex-1 flex-col"
                        >
                            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-7">
                                {/* 1. BIODATA MURID */}
                                <div className="space-y-3.5">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                        <UserCheck className="size-3.5 text-[#CA8A04]" />
                                        1. Biodata Murid
                                    </p>

                                    <div className="grid gap-3.5 sm:grid-cols-2">
                                        <div className="grid gap-1.5 sm:col-span-2">
                                            <Label htmlFor="reg_name">
                                                Nama Lengkap Murid
                                            </Label>
                                            <Input
                                                id="reg_name"
                                                value={regForm.data.name}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'name',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Masukkan nama lengkap murid"
                                                className="h-11 rounded-xl"
                                            />
                                            <InputError
                                                message={regForm.errors.name}
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_gender">
                                                Jenis Kelamin
                                            </Label>
                                            <select
                                                id="reg_gender"
                                                value={regForm.data.gender}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'gender',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                                            >
                                                <option value="Laki-laki">
                                                    Laki-laki
                                                </option>
                                                <option value="Perempuan">
                                                    Perempuan
                                                </option>
                                            </select>
                                            <InputError
                                                message={regForm.errors.gender}
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_religion">
                                                Agama
                                            </Label>
                                            <select
                                                id="reg_religion"
                                                value={regForm.data.religion}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'religion',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                                            >
                                                {RELIGION_OPTIONS.map((rel) => (
                                                    <option
                                                        key={rel}
                                                        value={rel}
                                                    >
                                                        {rel}
                                                    </option>
                                                ))}
                                            </select>
                                            <InputError
                                                message={
                                                    regForm.errors.religion
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_birth_place">
                                                Tempat Lahir
                                            </Label>
                                            <Input
                                                id="reg_birth_place"
                                                value={regForm.data.birth_place}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'birth_place',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Contoh: Bekasi"
                                                className="h-11 rounded-xl"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.birth_place
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_birth_date">
                                                Tanggal Lahir (Password Awal)
                                            </Label>
                                            <Input
                                                id="reg_birth_date"
                                                type="date"
                                                value={regForm.data.birth_date}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'birth_date',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 rounded-xl font-mono"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.birth_date
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* 2. ALAMAT LENGKAP & KONTAK PRIBADI MURID */}
                                <div className="space-y-3.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                        <MapPin className="size-3.5 text-[#CA8A04]" />
                                        2. Alamat Lengkap & Kontak Pribadi Murid
                                    </p>

                                    <div className="grid gap-3.5 sm:grid-cols-3">
                                        <div className="grid gap-1.5 sm:col-span-3">
                                            <Label htmlFor="reg_street">
                                                Nama Jalan
                                            </Label>
                                            <Input
                                                id="reg_street"
                                                value={
                                                    regForm.data.street_address
                                                }
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'street_address',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Contoh: Jl. Melati No. 12 RT 03 / RW 05"
                                                className="h-11 rounded-xl bg-white"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors
                                                        .street_address
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_village">
                                                Kelurahan
                                            </Label>
                                            <Input
                                                id="reg_village"
                                                value={regForm.data.village}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'village',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Kelurahan"
                                                className="h-11 rounded-xl bg-white"
                                            />
                                            <InputError
                                                message={regForm.errors.village}
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_district">
                                                Kecamatan
                                            </Label>
                                            <Input
                                                id="reg_district"
                                                value={regForm.data.district}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'district',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Kecamatan"
                                                className="h-11 rounded-xl bg-white"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.district
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_postal">
                                                Kode Pos
                                            </Label>
                                            <Input
                                                id="reg_postal"
                                                inputMode="numeric"
                                                value={regForm.data.postal_code}
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'postal_code',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Contoh: 17143"
                                                className="h-11 rounded-xl bg-white font-mono"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.postal_code
                                                }
                                            />
                                        </div>
                                    </div>

                                    <div className="grid gap-3.5 pt-1 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <Label htmlFor="reg_student_phone">
                                                    Nomor Pribadi Murid
                                                </Label>
                                                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                                                    Opsional
                                                </span>
                                            </div>
                                            <Input
                                                id="reg_student_phone"
                                                type="tel"
                                                value={
                                                    regForm.data.student_phone
                                                }
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'student_phone',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Kosongkan jika tidak punya"
                                                className="h-11 rounded-xl bg-white font-mono"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.student_phone
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <Label htmlFor="reg_student_email">
                                                    Email Pribadi Murid
                                                </Label>
                                                <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                                                    Opsional
                                                </span>
                                            </div>
                                            <Input
                                                id="reg_student_email"
                                                type="email"
                                                value={
                                                    regForm.data.student_email
                                                }
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'student_email',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Kosongkan jika tidak punya"
                                                className="h-11 rounded-xl bg-white font-mono"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.student_email
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* 3. BIODATA WALI MURID */}
                                <div className="space-y-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                        <HeartHandshake className="size-3.5 text-[#BE123C]" />
                                        3. Biodata Wali Murid
                                    </p>

                                    <div className="grid gap-3.5 sm:grid-cols-2">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_guardian_name">
                                                Nama Orang Tua / Wali
                                            </Label>
                                            <Input
                                                id="reg_guardian_name"
                                                value={
                                                    regForm.data.guardian_name
                                                }
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'guardian_name',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Nama Ayah / Ibu / Wali"
                                                className="h-11 rounded-xl"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors.guardian_name
                                                }
                                            />
                                        </div>

                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_guardian_phone">
                                                Nomor Telepon / WhatsApp
                                            </Label>
                                            <Input
                                                id="reg_guardian_phone"
                                                type="tel"
                                                value={
                                                    regForm.data.guardian_phone
                                                }
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'guardian_phone',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                placeholder="Contoh: 0812xxxxxxxx"
                                                className="h-11 rounded-xl font-mono"
                                            />
                                            <InputError
                                                message={
                                                    regForm.errors
                                                        .guardian_phone
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* 4. PENEMPATAN JENJANG & KELAS */}
                                <div className="space-y-3.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                        <GraduationCap className="size-3.5 text-[#CA8A04]" />
                                        4. Penempatan Jenjang & Kelas Belajar
                                    </p>

                                    <div className="grid gap-3.5 sm:grid-cols-3">
                                        <div className="grid gap-1.5">
                                            <Label htmlFor="reg_level">
                                                Jenjang Pendidikan
                                            </Label>
                                            <select
                                                id="reg_level"
                                                value={
                                                    regForm.data
                                                        .education_level_id
                                                }
                                                onChange={(e) =>
                                                    handleLevelChangeOnReg(
                                                        Number(e.target.value),
                                                    )
                                                }
                                                className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                                            >
                                                {levels.map((l) => (
                                                    <option
                                                        key={l.id}
                                                        value={l.id}
                                                    >
                                                        {l.name} —{' '}
                                                        {formatRupiah(
                                                            l.monthly_fee,
                                                        )}
                                                        /bln
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="grid gap-1.5 sm:col-span-2">
                                            <Label htmlFor="reg_class">
                                                Pilih Kelas & Jadwal Tersedia
                                            </Label>
                                            <select
                                                id="reg_class"
                                                value={
                                                    regForm.data.study_class_id
                                                }
                                                onChange={(e) =>
                                                    regForm.setData(
                                                        'study_class_id',
                                                        Number(e.target.value),
                                                    )
                                                }
                                                required
                                                className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm text-[#0F172A]"
                                            >
                                                {filteredClassesForReg.length ===
                                                    0 && (
                                                    <option value="">
                                                        -- Tidak ada kelas
                                                        dengan sisa slot di
                                                        jenjang ini --
                                                    </option>
                                                )}
                                                {filteredClassesForReg.map(
                                                    (c) => (
                                                        <option
                                                            key={c.id}
                                                            value={c.id}
                                                        >
                                                            {c.name} |{' '}
                                                            {c.days.join(', ')}{' '}
                                                            ({c.start_time}-
                                                            {c.end_time}) | Sisa{' '}
                                                            {c.remaining_quota}{' '}
                                                            slot
                                                        </option>
                                                    ),
                                                )}
                                            </select>
                                            <InputError
                                                message={
                                                    regForm.errors
                                                        .study_class_id
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-7 sm:py-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowRegisterModal(false)}
                                    className="h-11 rounded-xl border-[#CBD5E1] bg-white px-5 font-semibold text-[#0F172A]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={
                                        regForm.processing ||
                                        filteredClassesForReg.length === 0
                                    }
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    {regForm.processing
                                        ? 'Memproses Pendaftaran...'
                                        : 'Simpan Pendaftaran & Terima SPP Awal'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* ==================== MODAL EDIT BIODATA MURID ==================== */}
                <Dialog
                    open={editing !== null}
                    onOpenChange={(open) => {
                        if (!open) setEditing(null);
                    }}
                >
                    <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-7 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                Edit Biodata Murid: {editing?.name}{' '}
                                <span className="font-mono text-sm text-[#64748B]">
                                    ({editing?.student_code})
                                </span>
                            </DialogTitle>
                            <DialogDescription className="text-xs text-[#64748B]">
                                Perbarui biodata pribadi murid, alamat, kontak
                                wali, serta penempatan kelas aktif.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={submitEdit}
                            className="flex min-h-0 flex-1 flex-col"
                        >
                            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-7">
                                <div className="grid gap-3.5 sm:grid-cols-2">
                                    <div className="grid gap-1.5 sm:col-span-2">
                                        <Label>Nama Lengkap Murid</Label>
                                        <Input
                                            value={editForm.data.name}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'name',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl"
                                        />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Jenis Kelamin</Label>
                                        <select
                                            value={editForm.data.gender}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'gender',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="">
                                                -- Pilih --
                                            </option>
                                            <option value="Laki-laki">
                                                Laki-laki
                                            </option>
                                            <option value="Perempuan">
                                                Perempuan
                                            </option>
                                        </select>
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Agama</Label>
                                        <select
                                            value={editForm.data.religion}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'religion',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="">
                                                -- Pilih --
                                            </option>
                                            {RELIGION_OPTIONS.map((rel) => (
                                                <option key={rel} value={rel}>
                                                    {rel}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Tempat Lahir</Label>
                                        <Input
                                            value={editForm.data.birth_place}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'birth_place',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl"
                                        />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label>Tanggal Lahir</Label>
                                        <Input
                                            type="date"
                                            value={editForm.data.birth_date}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'birth_date',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-3.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:grid-cols-3">
                                    <div className="grid gap-1.5 sm:col-span-3">
                                        <Label>Nama Jalan</Label>
                                        <Input
                                            value={editForm.data.street_address}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'street_address',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl bg-white"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Kelurahan</Label>
                                        <Input
                                            value={editForm.data.village}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'village',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl bg-white"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Kecamatan</Label>
                                        <Input
                                            value={editForm.data.district}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'district',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl bg-white"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Kode Pos</Label>
                                        <Input
                                            value={editForm.data.postal_code}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'postal_code',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl bg-white font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-3.5 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label>
                                            Nomor Pribadi Murid (Opsional)
                                        </Label>
                                        <Input
                                            value={editForm.data.student_phone}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'student_phone',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Kosongkan jika tidak punya"
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>
                                            Email Pribadi Murid (Opsional)
                                        </Label>
                                        <Input
                                            type="email"
                                            value={editForm.data.student_email}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'student_email',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Kosongkan jika tidak punya"
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Nama Orang Tua / Wali</Label>
                                        <Input
                                            value={editForm.data.guardian_name}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'guardian_name',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Nomor Telepon Wali</Label>
                                        <Input
                                            value={editForm.data.guardian_phone}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'guardian_phone',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Kelas Aktif</Label>
                                        <select
                                            value={editForm.data.study_class_id}
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'study_class_id',
                                                    e.target.value
                                                        ? Number(e.target.value)
                                                        : '',
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="">
                                                -- Pilih Kelas --
                                            </option>
                                            {classes
                                                .filter(
                                                    (c) =>
                                                        c.education_level_id ===
                                                        Number(
                                                            editForm.data
                                                                .education_level_id,
                                                        ),
                                                )
                                                .map((c) => (
                                                    <option
                                                        key={c.id}
                                                        value={c.id}
                                                    >
                                                        {c.name} (Sisa{' '}
                                                        {c.remaining_quota})
                                                    </option>
                                                ))}
                                        </select>
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Status Keaktifan</Label>
                                        <select
                                            value={
                                                editForm.data.is_active
                                                    ? '1'
                                                    : '0'
                                            }
                                            onChange={(e) =>
                                                editForm.setData(
                                                    'is_active',
                                                    e.target.value === '1',
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="1">
                                                Aktif Belajar
                                            </option>
                                            <option value="0">
                                                Nonaktif / Berhenti
                                            </option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-7 sm:py-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                    onClick={() => setEditing(null)}
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={editForm.processing}
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    {editForm.processing
                                        ? 'Menyimpan...'
                                        : 'Simpan Perubahan'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-6">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            router.get(
                                '/students',
                                { search, level_id: filters.level_id },
                                { preserveState: true },
                            );
                        }}
                        className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between"
                    >
                        <div className="flex flex-wrap gap-1.5">
                            <button
                                type="button"
                                onClick={() =>
                                    router.get(
                                        '/students',
                                        { search, level_id: '' },
                                        { preserveState: true },
                                    )
                                }
                                className={`h-11 rounded-lg px-3 text-xs font-semibold ${
                                    filters.level_id === ''
                                        ? 'bg-[#0F172A] text-white'
                                        : 'bg-[#F1F5F9] text-[#475569]'
                                }`}
                            >
                                Semua
                            </button>
                            {levels.map((l) => (
                                <button
                                    key={l.id}
                                    type="button"
                                    onClick={() =>
                                        router.get(
                                            '/students',
                                            { search, level_id: l.id },
                                            { preserveState: true },
                                        )
                                    }
                                    className={`h-11 rounded-lg px-3 text-xs font-semibold ${
                                        filters.level_id === String(l.id)
                                            ? 'bg-[#0F172A] text-white'
                                            : 'bg-[#F1F5F9] text-[#475569]'
                                    }`}
                                >
                                    {l.name}
                                </button>
                            ))}
                        </div>

                        <div className="flex w-full gap-2 lg:w-auto">
                            <Input
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Cari kode R26..., nama, wali, WA..."
                                className="h-11 flex-1 rounded-xl lg:w-72"
                            />
                            <Button
                                type="submit"
                                variant="outline"
                                className="h-11 shrink-0 rounded-xl px-3.5"
                            >
                                <Search className="size-4" />
                            </Button>
                        </div>
                    </form>

                    {/* Mobile Stacked Cards (< 768px) */}
                    <div className="space-y-3 md:hidden">
                        {students.data.map((s) => (
                            <div
                                key={s.id}
                                className="space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="font-mono text-xs font-bold text-[#0F172A]">
                                                {s.student_code}
                                            </span>
                                            <span
                                                className={`rounded border px-2 py-0.5 text-[11px] font-semibold ${levelBadgeClass(s.level_slug)}`}
                                            >
                                                {s.level_name}
                                            </span>
                                            {!s.is_active && (
                                                <span className="rounded bg-[#FFF1F2] px-1.5 py-0.5 text-[10px] font-bold text-[#BE123C]">
                                                    NONAKTIF
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-1 font-display text-base font-bold text-[#0F172A]">
                                            {s.name}
                                        </p>
                                        <p className="truncate font-mono text-xs text-[#64748B]">
                                            {s.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid gap-1.5 border-t border-[#E2E8F0] pt-2.5 text-xs text-[#475569]">
                                    <p>
                                        Kelas:{' '}
                                        <strong className="text-[#0F172A]">
                                            {s.active_class_name ??
                                                'Belum ada kelas'}
                                        </strong>
                                    </p>
                                    <p>
                                        Wali:{' '}
                                        <strong className="text-[#0F172A]">
                                            {s.guardian_name}
                                        </strong>{' '}
                                        (
                                        <span className="font-mono">
                                            {s.guardian_phone}
                                        </span>
                                        )
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-2 pt-1">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-11 rounded-xl bg-white"
                                        onClick={() => startEdit(s)}
                                    >
                                        <Edit3 className="mr-1.5 size-3.5" />
                                        Edit Biodata
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        className="h-11 rounded-xl bg-white"
                                        onClick={() => {
                                            if (
                                                confirm(
                                                    `Reset password akun ${s.name} kembali ke tanggal lahir?`,
                                                )
                                            ) {
                                                router.post(
                                                    `/students/${s.id}/reset-password`,
                                                );
                                            }
                                        }}
                                    >
                                        <RotateCcw className="mr-1.5 size-3.5" />
                                        Reset Sandi
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Tablet & Desktop Table (>= 768px) */}
                    <div className="hidden overflow-x-auto md:block">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs font-semibold text-[#475569] uppercase">
                                    <th className="px-3.5 py-3">
                                        Kode & Email Login
                                    </th>
                                    <th className="px-3.5 py-3">
                                        Biodata Murid
                                    </th>
                                    <th className="px-3.5 py-3">
                                        Jenjang & Kelas
                                    </th>
                                    <th className="px-3.5 py-3">Wali Murid</th>
                                    <th className="px-3.5 py-3 text-right">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9]">
                                {students.data.map((s) => (
                                    <tr
                                        key={s.id}
                                        className="hover:bg-[#F8FAFC]/70"
                                    >
                                        <td className="px-3.5 py-3.5">
                                            <p className="font-mono font-bold text-[#0F172A]">
                                                {s.student_code}
                                            </p>
                                            <p className="font-mono text-xs text-[#64748B]">
                                                {s.email}
                                            </p>
                                        </td>
                                        <td className="px-3.5 py-3.5">
                                            <p className="font-semibold text-[#0F172A]">
                                                {s.name}
                                            </p>
                                            <p className="text-xs text-[#64748B]">
                                                {s.birth_place
                                                    ? `${s.birth_place}, `
                                                    : ''}
                                                <span className="font-mono">
                                                    {s.birth_date ?? '-'}
                                                </span>
                                                {s.gender && ` • ${s.gender}`}
                                                {!s.is_active && (
                                                    <span className="ml-2 rounded bg-[#FFF1F2] px-1.5 py-0.5 text-[10px] font-bold text-[#BE123C]">
                                                        NONAKTIF
                                                    </span>
                                                )}
                                            </p>
                                        </td>
                                        <td className="px-3.5 py-3.5">
                                            <span
                                                className={`inline-block rounded border px-2 py-0.5 text-xs font-semibold ${levelBadgeClass(s.level_slug)}`}
                                            >
                                                {s.level_name}
                                            </span>
                                            <p className="mt-1 text-xs font-medium text-[#334155]">
                                                {s.active_class_name ??
                                                    'Belum ada kelas'}
                                            </p>
                                            <p className="text-[11px] text-[#64748B]">
                                                {s.active_class_schedule}
                                            </p>
                                        </td>
                                        <td className="px-3.5 py-3.5">
                                            <p className="font-medium text-[#0F172A]">
                                                {s.guardian_name}
                                            </p>
                                            <p className="font-mono text-xs text-[#475569]">
                                                {s.guardian_phone}
                                            </p>
                                        </td>
                                        <td className="px-3.5 py-3.5 text-right">
                                            <div className="inline-flex gap-1.5">
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => startEdit(s)}
                                                >
                                                    <Edit3 className="size-3.5" />
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    title="Reset Password ke Tanggal Lahir"
                                                    onClick={() => {
                                                        if (
                                                            confirm(
                                                                `Reset password akun ${s.name} kembali ke tanggal lahir?`,
                                                            )
                                                        ) {
                                                            router.post(
                                                                `/students/${s.id}/reset-password`,
                                                            );
                                                        }
                                                    }}
                                                >
                                                    <RotateCcw className="size-3.5" />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {students.last_page > 1 && (
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1F5F9] pt-4">
                            <p className="text-xs text-[#64748B]">
                                Halaman {students.current_page} dari{' '}
                                {students.last_page}
                            </p>
                            <div className="flex flex-wrap gap-1">
                                {students.links.map((lnk, idx) =>
                                    lnk.url ? (
                                        <Link
                                            key={idx}
                                            href={lnk.url}
                                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                                                lnk.active
                                                    ? 'bg-[#0F172A] text-white'
                                                    : 'bg-[#F1F5F9] text-[#475569]'
                                            }`}
                                            dangerouslySetInnerHTML={{
                                                __html: lnk.label,
                                            }}
                                        />
                                    ) : null,
                                )}
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}
