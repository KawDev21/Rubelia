import { Head, router, usePage } from '@inertiajs/react';
import {
    BookOpen,
    Camera,
    Check,
    GraduationCap,
    HeartHandshake,
    IdCard,
    Mail,
    MapPin,
    PenLine,
    Phone,
    Trash2,
    UserCheck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import InputError from '@/components/input-error';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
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
import { useInitials } from '@/hooks/use-initials';
import { formatDateId, roleLabel } from '@/lib/rubelia';
import { edit } from '@/routes/profile';
import type { Auth } from '@/types';

type EducationLevelOption = {
    id: number;
    name: string;
    slug: string;
};

type StudentProfileData = {
    id: number;
    student_code: string;
    education_level_id: number;
    education_level_name: string;
    enrolled_at?: string | null;
    entry_period: string;
    gender: string;
    religion: string;
    birth_place: string;
    birth_date: string;
    street_address: string;
    village: string;
    district: string;
    postal_code: string;
    student_phone: string;
    student_email: string;
    guardian_name: string;
    guardian_phone: string;
};

type ProfilePageProps = {
    auth: Auth;
    studentProfile: StudentProfileData | null;
    educationLevels: EducationLevelOption[];
    mentorSpecialization?: string | null;
    errors?: Record<string, string>;
};

const RELIGION_OPTIONS = [
    'Islam',
    'Kristen Protestan',
    'Katolik',
    'Hindu',
    'Buddha',
    'Konghucu',
];

function ReadField({
    label,
    value,
    mono = false,
    emptyText = 'Belum diisi',
}: {
    label: string;
    value?: string | null;
    mono?: boolean;
    emptyText?: string;
}) {
    const filled = Boolean(value && value.trim() !== '');
    return (
        <div className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFC]/80 px-4 py-3">
            <p className="text-xs font-medium text-[#64748B]">{label}</p>
            <p
                className={`mt-1 text-sm font-semibold break-words ${
                    filled ? 'text-[#0F172A]' : 'font-normal text-[#94A3B8]'
                } ${mono && filled ? 'font-mono' : ''}`}
            >
                {filled ? value : emptyText}
            </p>
        </div>
    );
}

export default function Profile({
    studentProfile,
    educationLevels = [],
    mentorSpecialization,
}: {
    mustVerifyEmail?: boolean;
    status?: string;
    studentProfile: StudentProfileData | null;
    educationLevels?: EducationLevelOption[];
    mentorSpecialization?: string | null;
}) {
    const { auth, errors } = usePage<ProfilePageProps>().props;
    const getInitials = useInitials();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const user = auth.user;
    const isStudent = user.role === 'student' && studentProfile !== null;

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [processing, setProcessing] = useState(false);
    const [avatarFile, setAvatarFile] = useState<File | null>(null);
    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const [removeAvatar, setRemoveAvatar] = useState(false);

    const buildInitialFormState = () => ({
        name: user.name ?? '',
        email: user.email ?? '',
        phone: (user.phone as string | undefined) ?? '',
        birth_date:
            studentProfile?.birth_date ??
            (user.birth_date as string | undefined)?.slice(0, 10) ??
            '',
        student_code: studentProfile?.student_code ?? '',
        education_level_id:
            studentProfile?.education_level_id ?? educationLevels[0]?.id ?? 1,
        entry_period: studentProfile?.entry_period ?? '',
        gender: studentProfile?.gender ?? '',
        religion: studentProfile?.religion ?? '',
        birth_place: studentProfile?.birth_place ?? '',
        street_address: studentProfile?.street_address ?? '',
        village: studentProfile?.village ?? '',
        district: studentProfile?.district ?? '',
        postal_code: studentProfile?.postal_code ?? '',
        student_phone: studentProfile?.student_phone ?? '',
        student_email: studentProfile?.student_email ?? '',
        guardian_name: studentProfile?.guardian_name ?? '',
        guardian_phone: studentProfile?.guardian_phone ?? '',
        specialization: mentorSpecialization ?? '',
    });

    const [formState, setFormState] = useState(buildInitialFormState);

    useEffect(() => {
        setFormState(buildInitialFormState());
    }, [user, studentProfile, educationLevels, mentorSpecialization]);

    useEffect(() => {
        return () => {
            if (avatarPreview) {
                URL.revokeObjectURL(avatarPreview);
            }
        };
    }, [avatarPreview]);

    const setField = <K extends keyof typeof formState>(
        key: K,
        value: (typeof formState)[K],
    ) => {
        setFormState((prev) => ({ ...prev, [key]: value }));
    };

    const handlePickPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (avatarPreview) {
            URL.revokeObjectURL(avatarPreview);
        }

        setAvatarFile(file);
        setAvatarPreview(URL.createObjectURL(file));
        setRemoveAvatar(false);
        setIsModalOpen(true);
    };

    const handleMarkRemovePhoto = () => {
        if (avatarPreview) {
            URL.revokeObjectURL(avatarPreview);
        }
        setAvatarFile(null);
        setAvatarPreview(null);
        setRemoveAvatar(true);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleCancelEdit = () => {
        if (avatarPreview) {
            URL.revokeObjectURL(avatarPreview);
        }
        setAvatarFile(null);
        setAvatarPreview(null);
        setRemoveAvatar(false);
        setFormState(buildInitialFormState());
        setIsModalOpen(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);

        const payload: Record<string, string | number | boolean | File | null> =
            {
                _method: 'patch',
                name: formState.name,
                birth_date: formState.birth_date || '',
                remove_avatar: removeAvatar ? 1 : 0,
            };

        if (avatarFile) {
            payload.avatar = avatarFile;
        }

        if (isStudent) {
            payload.student_code = formState.student_code;
            payload.education_level_id = Number(formState.education_level_id);
            payload.entry_period = formState.entry_period;
            payload.gender = formState.gender;
            payload.religion = formState.religion;
            payload.birth_place = formState.birth_place;
            payload.street_address = formState.street_address;
            payload.village = formState.village;
            payload.district = formState.district;
            payload.postal_code = formState.postal_code;
            payload.student_phone = formState.student_phone;
            payload.student_email = formState.student_email;
            payload.guardian_name = formState.guardian_name;
            payload.guardian_phone = formState.guardian_phone;
        } else {
            payload.email = formState.email;
            payload.phone = formState.phone;
            if (user.role === 'mentor') {
                payload.specialization = formState.specialization;
            }
        }

        router.post('/settings/profile', payload, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setAvatarFile(null);
                if (avatarPreview) {
                    URL.revokeObjectURL(avatarPreview);
                    setAvatarPreview(null);
                }
                setRemoveAvatar(false);
                setIsModalOpen(false);
            },
            onFinish: () => {
                setProcessing(false);
            },
        });
    };

    const previewOrCurrentAvatar = removeAvatar
        ? undefined
        : (avatarPreview ?? user.avatar);

    const activeLevelName =
        educationLevels.find(
            (lvl) => lvl.id === Number(formState.education_level_id),
        )?.name ??
        studentProfile?.education_level_name ??
        '-';

    return (
        <>
            <Head title="Profil Akun" />

            <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handlePickPhoto}
                className="hidden"
            />

            <div className="space-y-5 sm:space-y-6">
                {/* KARTU ATAS: FOTO PROFIL & RINGKASAN IDENTITAS */}
                <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.06)] sm:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                            <div className="relative shrink-0">
                                <Avatar className="size-22 overflow-hidden rounded-full border-[3px] border-[#E2A829] bg-[#F8FAFC] shadow-sm sm:size-24">
                                    <AvatarImage
                                        src={user.avatar}
                                        alt={user.name}
                                        className="object-cover"
                                    />
                                    <AvatarFallback className="rounded-full bg-[#0F172A] font-display text-xl font-bold text-[#E2A829]">
                                        {getInitials(user.name)}
                                    </AvatarFallback>
                                </Avatar>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsModalOpen(true);
                                        setTimeout(
                                            () => fileInputRef.current?.click(),
                                            80,
                                        );
                                    }}
                                    title="Upload foto profil"
                                    aria-label="Upload foto profil"
                                    className="absolute -right-1 -bottom-1 flex size-9 items-center justify-center rounded-full border-2 border-white bg-[#E2A829] text-[#0F172A] shadow-sm transition-transform hover:bg-[#CA8A04] active:scale-95"
                                >
                                    <Camera className="size-4 stroke-[2.25]" />
                                </button>
                            </div>

                            <div className="min-w-0 space-y-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    {isStudent ? (
                                        <>
                                            <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-semibold text-[#E2A829]">
                                                NIM:{' '}
                                                {studentProfile.student_code}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-lg border border-[#E2A829]/40 bg-[#FEF9C3] px-2.5 py-1 text-xs font-semibold text-[#713F12]">
                                                <GraduationCap className="size-3.5" />
                                                {
                                                    studentProfile.education_level_name
                                                }
                                            </span>
                                            {studentProfile.entry_period && (
                                                <span className="inline-flex items-center rounded-lg bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#334155]">
                                                    Periode:{' '}
                                                    {
                                                        studentProfile.entry_period
                                                    }
                                                </span>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <span className="inline-flex items-center rounded-lg bg-[#0F172A] px-2.5 py-1 font-mono text-xs font-semibold text-[#E2A829]">
                                                {auth.identityCode ?? 'RUBELIA'}
                                            </span>
                                            <span className="inline-flex items-center rounded-lg bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#334155]">
                                                {roleLabel(user.role)}
                                            </span>
                                        </>
                                    )}
                                </div>

                                <div>
                                    <h2 className="font-display text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
                                        {user.name}
                                    </h2>
                                    <p className="mt-0.5 text-xs text-[#64748B]">
                                        Akun Login Resmi:{' '}
                                        <span className="font-mono font-semibold text-[#334155]">
                                            {user.email}
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                            <Button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="h-11 w-full gap-2 rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                            >
                                <PenLine className="size-4" />
                                <span>
                                    {isStudent
                                        ? 'Edit Detail & Biodata'
                                        : 'Edit Profil'}
                                </span>
                            </Button>
                        </div>
                    </div>
                </section>

                {isStudent ? (
                    <>
                        {/* BAGIAN 1: DETAIL MURID */}
                        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.05)] sm:p-6">
                            <div className="mb-4 flex items-center gap-2.5 border-b border-[#F1F5F9] pb-3.5">
                                <span className="flex size-9 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0F172A]">
                                    <IdCard className="size-4.5 stroke-[2]" />
                                </span>
                                <div>
                                    <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                                        Detail Murid
                                    </h3>
                                    <p className="text-xs text-[#64748B]">
                                        Identitas utama akademik murid di
                                        Bimbingan Belajar Rubelia.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <ReadField
                                    label="Nama Lengkap Murid"
                                    value={user.name}
                                />
                                <ReadField
                                    label="NIM (Nomor Induk Murid)"
                                    value={studentProfile.student_code}
                                    mono
                                />
                                <ReadField
                                    label="Jenjang Pendidikan"
                                    value={studentProfile.education_level_name}
                                />
                                <ReadField
                                    label="Periode Masuk"
                                    value={studentProfile.entry_period}
                                />
                            </div>
                        </section>

                        {/* BAGIAN 2: BIODATA LENGKAP MURID */}
                        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.05)] sm:p-6">
                            <div className="mb-4 flex items-center gap-2.5 border-b border-[#F1F5F9] pb-3.5">
                                <span className="flex size-9 items-center justify-center rounded-xl bg-[#0F172A] text-[#E2A829]">
                                    <UserCheck className="size-4.5 stroke-[2]" />
                                </span>
                                <div>
                                    <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                                        Biodata Lengkap Murid
                                    </h3>
                                    <p className="text-xs text-[#64748B]">
                                        Data pribadi, alamat domisili lengkap,
                                        serta kontak murid.
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-5">
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <ReadField
                                        label="Jenis Kelamin"
                                        value={studentProfile.gender}
                                    />
                                    <ReadField
                                        label="Agama"
                                        value={studentProfile.religion}
                                    />
                                    <ReadField
                                        label="Tempat Lahir"
                                        value={studentProfile.birth_place}
                                    />
                                    <ReadField
                                        label="Tanggal Lahir"
                                        value={
                                            studentProfile.birth_date
                                                ? formatDateId(
                                                      studentProfile.birth_date,
                                                  )
                                                : ''
                                        }
                                    />
                                </div>

                                <div className="space-y-2.5">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#475569] uppercase">
                                        <MapPin className="size-3.5 text-[#CA8A04]" />
                                        Alamat Tempat Tinggal
                                    </p>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <ReadField
                                                label="Nama Jalan"
                                                value={
                                                    studentProfile.street_address
                                                }
                                            />
                                        </div>
                                        <ReadField
                                            label="Kelurahan"
                                            value={studentProfile.village}
                                        />
                                        <ReadField
                                            label="Kecamatan"
                                            value={studentProfile.district}
                                        />
                                        <ReadField
                                            label="Kode Pos"
                                            value={studentProfile.postal_code}
                                            mono
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2.5">
                                    <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#475569] uppercase">
                                        <Phone className="size-3.5 text-[#CA8A04]" />
                                        Kontak Pribadi Murid
                                    </p>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <ReadField
                                            label="Nomor HP Murid"
                                            value={studentProfile.student_phone}
                                            mono
                                            emptyText="Tidak ada / belum diisi"
                                        />
                                        <ReadField
                                            label="Email Murid"
                                            value={studentProfile.student_email}
                                            mono
                                            emptyText="Tidak ada / belum diisi"
                                        />
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* BAGIAN 3: BIODATA SINGKAT ORANG TUA / WALI */}
                        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.05)] sm:p-6">
                            <div className="mb-4 flex items-center gap-2.5 border-b border-[#F1F5F9] pb-3.5">
                                <span className="flex size-9 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#BE123C]">
                                    <HeartHandshake className="size-4.5 stroke-[2]" />
                                </span>
                                <div>
                                    <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                                        Biodata Singkat Orang Tua / Wali
                                    </h3>
                                    <p className="text-xs text-[#64748B]">
                                        Kontak orang tua/wali untuk informasi
                                        kehadiran dan tagihan SPP.
                                    </p>
                                </div>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                                <ReadField
                                    label="Nama Orang Tua / Wali"
                                    value={studentProfile.guardian_name}
                                />
                                <ReadField
                                    label="Nomor HP Orang Tua / Wali"
                                    value={studentProfile.guardian_phone}
                                    mono
                                />
                            </div>
                        </section>
                    </>
                ) : (
                    /* PROFIL UNTUK ROLE STAF / ADMIN / MENTOR / OWNER */
                    <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.05)] sm:p-6">
                        <div className="mb-4 flex items-center gap-2.5 border-b border-[#F1F5F9] pb-3.5">
                            <span className="flex size-9 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0F172A]">
                                <BookOpen className="size-4.5 stroke-[2]" />
                            </span>
                            <div>
                                <h3 className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                                    Biodata Akun {roleLabel(user.role)}
                                </h3>
                                <p className="text-xs text-[#64748B]">
                                    Informasi identitas, kontak WhatsApp, dan
                                    email akun resmi.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <ReadField label="Nama Lengkap" value={user.name} />
                            <ReadField
                                label="Email Login"
                                value={user.email}
                                mono
                            />
                            <ReadField
                                label="Nomor HP / WhatsApp"
                                value={formState.phone}
                                mono
                            />
                            <ReadField
                                label="Tanggal Lahir"
                                value={
                                    formState.birth_date
                                        ? formatDateId(formState.birth_date)
                                        : ''
                                }
                            />
                            {user.role === 'mentor' && (
                                <div className="sm:col-span-2">
                                    <ReadField
                                        label="Bidang Spesialisasi Mengajar"
                                        value={formState.specialization}
                                    />
                                </div>
                            )}
                        </div>
                    </section>
                )}
            </div>

            {/* MODAL POP-UP EDIT PROFIL & BIODATA */}
            <Dialog
                open={isModalOpen}
                onOpenChange={(open) => {
                    if (!open) {
                        handleCancelEdit();
                    } else {
                        setIsModalOpen(true);
                    }
                }}
            >
                <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-2xl flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                    <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                        <DialogTitle className="font-display text-lg font-bold text-[#0F172A] sm:text-xl">
                            {isStudent
                                ? 'Edit Detail & Biodata Murid'
                                : `Edit Profil Akun ${roleLabel(user.role)}`}
                        </DialogTitle>
                        <DialogDescription className="text-xs text-[#64748B]">
                            Perbarui foto profil serta kelengkapan biodata akun
                            Anda, lalu tekan tombol Simpan Perubahan Profil.
                        </DialogDescription>
                    </DialogHeader>

                    <form
                        onSubmit={handleSubmit}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
                            {/* FOTO PROFIL DI DALAM MODAL */}
                            <div className="flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-3.5">
                                    <Avatar className="size-16 overflow-hidden rounded-full border-2 border-[#E2A829] bg-white shadow-sm">
                                        <AvatarImage
                                            src={previewOrCurrentAvatar}
                                            alt={user.name}
                                            className="object-cover"
                                        />
                                        <AvatarFallback className="rounded-full bg-[#0F172A] font-display text-base font-bold text-[#E2A829]">
                                            {getInitials(user.name)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="space-y-0.5">
                                        <p className="text-sm font-semibold text-[#0F172A]">
                                            Foto Profil Akun
                                        </p>
                                        <p className="text-xs text-[#64748B]">
                                            Format JPG, PNG, atau WEBP (maksimal
                                            2 MB).
                                        </p>
                                        <InputError message={errors?.avatar} />
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                        className="h-11 gap-1.5 rounded-xl border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#0F172A]"
                                    >
                                        <Camera className="size-3.5" />
                                        <span>Pilih Foto</span>
                                    </Button>

                                    {(user.avatar || avatarPreview) &&
                                        !removeAvatar && (
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={handleMarkRemovePhoto}
                                                className="h-11 gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#BE123C] hover:bg-[#FFF1F2] hover:text-[#BE123C]"
                                            >
                                                <Trash2 className="size-3.5" />
                                                <span>Hapus Foto</span>
                                            </Button>
                                        )}
                                </div>
                            </div>

                            {isStudent ? (
                                <>
                                    {/* 1. DETAIL MURID */}
                                    <div className="space-y-3">
                                        <p className="text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                            1. Detail Akademik Murid
                                        </p>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="name">
                                                    Nama Lengkap Murid
                                                </Label>
                                                <Input
                                                    id="name"
                                                    value={formState.name}
                                                    onChange={(e) =>
                                                        setField(
                                                            'name',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    placeholder="Masukkan nama lengkap murid"
                                                    className="h-11 rounded-xl"
                                                />
                                                <InputError
                                                    message={errors?.name}
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="student_code">
                                                    NIM (Nomor Induk Murid)
                                                </Label>
                                                <Input
                                                    id="student_code"
                                                    value={
                                                        formState.student_code
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'student_code',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    placeholder="Contoh: R26110001"
                                                    className="h-11 rounded-xl font-mono uppercase"
                                                />
                                                <InputError
                                                    message={
                                                        errors?.student_code
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="education_level_id">
                                                    Jenjang Pendidikan
                                                </Label>
                                                <select
                                                    id="education_level_id"
                                                    value={
                                                        formState.education_level_id
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'education_level_id',
                                                            Number(
                                                                e.target.value,
                                                            ),
                                                        )
                                                    }
                                                    className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#E2A829] focus:ring-2 focus:ring-[#E2A829]/30 focus:outline-none"
                                                >
                                                    {educationLevels.map(
                                                        (lvl) => (
                                                            <option
                                                                key={lvl.id}
                                                                value={lvl.id}
                                                            >
                                                                {lvl.name}
                                                            </option>
                                                        ),
                                                    )}
                                                    {educationLevels.length ===
                                                        0 && (
                                                        <option
                                                            value={
                                                                formState.education_level_id
                                                            }
                                                        >
                                                            {activeLevelName}
                                                        </option>
                                                    )}
                                                </select>
                                                <InputError
                                                    message={
                                                        errors?.education_level_id
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="entry_period">
                                                    Periode Masuk
                                                </Label>
                                                <Input
                                                    id="entry_period"
                                                    value={
                                                        formState.entry_period
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'entry_period',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Contoh: November 2026"
                                                    className="h-11 rounded-xl"
                                                />
                                                <InputError
                                                    message={
                                                        errors?.entry_period
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* 2. BIODATA PRIBADI & ALAMAT */}
                                    <div className="space-y-4 border-t border-[#E2E8F0] pt-5">
                                        <p className="text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                            2. Biodata Pribadi & Alamat Lengkap
                                        </p>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="gender">
                                                    Jenis Kelamin
                                                </Label>
                                                <select
                                                    id="gender"
                                                    value={formState.gender}
                                                    onChange={(e) =>
                                                        setField(
                                                            'gender',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#E2A829] focus:ring-2 focus:ring-[#E2A829]/30 focus:outline-none"
                                                >
                                                    <option value="">
                                                        -- Pilih Jenis Kelamin
                                                        --
                                                    </option>
                                                    <option value="Laki-laki">
                                                        Laki-laki
                                                    </option>
                                                    <option value="Perempuan">
                                                        Perempuan
                                                    </option>
                                                </select>
                                                <InputError
                                                    message={errors?.gender}
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="religion">
                                                    Agama
                                                </Label>
                                                <select
                                                    id="religion"
                                                    value={formState.religion}
                                                    onChange={(e) =>
                                                        setField(
                                                            'religion',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#E2A829] focus:ring-2 focus:ring-[#E2A829]/30 focus:outline-none"
                                                >
                                                    <option value="">
                                                        -- Pilih Agama --
                                                    </option>
                                                    {RELIGION_OPTIONS.map(
                                                        (rel) => (
                                                            <option
                                                                key={rel}
                                                                value={rel}
                                                            >
                                                                {rel}
                                                            </option>
                                                        ),
                                                    )}
                                                </select>
                                                <InputError
                                                    message={errors?.religion}
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="birth_place">
                                                    Tempat Lahir
                                                </Label>
                                                <Input
                                                    id="birth_place"
                                                    value={
                                                        formState.birth_place
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'birth_place',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Contoh: Bekasi"
                                                    className="h-11 rounded-xl"
                                                />
                                                <InputError
                                                    message={
                                                        errors?.birth_place
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="birth_date">
                                                    Tanggal Lahir
                                                </Label>
                                                <Input
                                                    id="birth_date"
                                                    type="date"
                                                    value={formState.birth_date}
                                                    onChange={(e) =>
                                                        setField(
                                                            'birth_date',
                                                            e.target.value,
                                                        )
                                                    }
                                                    className="h-11 rounded-xl font-mono"
                                                />
                                                <InputError
                                                    message={errors?.birth_date}
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]/70 p-4">
                                            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                                <MapPin className="size-3.5 text-[#CA8A04]" />
                                                Alamat Tempat Tinggal Lengkap
                                            </p>

                                            <div className="grid gap-4 sm:grid-cols-2">
                                                <div className="grid gap-1.5 sm:col-span-2">
                                                    <Label htmlFor="street_address">
                                                        Nama Jalan
                                                    </Label>
                                                    <Input
                                                        id="street_address"
                                                        value={
                                                            formState.street_address
                                                        }
                                                        onChange={(e) =>
                                                            setField(
                                                                'street_address',
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder="Contoh: Jl. Melati No. 12 RT 03 / RW 05"
                                                        className="h-11 rounded-xl bg-white"
                                                    />
                                                    <InputError
                                                        message={
                                                            errors?.street_address
                                                        }
                                                    />
                                                </div>

                                                <div className="grid gap-1.5">
                                                    <Label htmlFor="village">
                                                        Kelurahan
                                                    </Label>
                                                    <Input
                                                        id="village"
                                                        value={
                                                            formState.village
                                                        }
                                                        onChange={(e) =>
                                                            setField(
                                                                'village',
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder="Contoh: Harapan Mulya"
                                                        className="h-11 rounded-xl bg-white"
                                                    />
                                                    <InputError
                                                        message={
                                                            errors?.village
                                                        }
                                                    />
                                                </div>

                                                <div className="grid gap-1.5">
                                                    <Label htmlFor="district">
                                                        Kecamatan
                                                    </Label>
                                                    <Input
                                                        id="district"
                                                        value={
                                                            formState.district
                                                        }
                                                        onChange={(e) =>
                                                            setField(
                                                                'district',
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder="Contoh: Medan Satria"
                                                        className="h-11 rounded-xl bg-white"
                                                    />
                                                    <InputError
                                                        message={
                                                            errors?.district
                                                        }
                                                    />
                                                </div>

                                                <div className="grid gap-1.5">
                                                    <Label htmlFor="postal_code">
                                                        Kode Pos
                                                    </Label>
                                                    <Input
                                                        id="postal_code"
                                                        inputMode="numeric"
                                                        value={
                                                            formState.postal_code
                                                        }
                                                        onChange={(e) =>
                                                            setField(
                                                                'postal_code',
                                                                e.target.value,
                                                            )
                                                        }
                                                        placeholder="Contoh: 17143"
                                                        className="h-11 rounded-xl bg-white font-mono"
                                                    />
                                                    <InputError
                                                        message={
                                                            errors?.postal_code
                                                        }
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="grid gap-1.5">
                                                <div className="flex items-center justify-between gap-2">
                                                    <Label htmlFor="student_phone">
                                                        Nomor HP Murid
                                                    </Label>
                                                    <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                                                        Opsional
                                                    </span>
                                                </div>
                                                <Input
                                                    id="student_phone"
                                                    type="tel"
                                                    value={
                                                        formState.student_phone
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'student_phone',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Kosongkan bila tidak ada"
                                                    className="h-11 rounded-xl font-mono"
                                                />
                                                <InputError
                                                    message={
                                                        errors?.student_phone
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <div className="flex items-center justify-between gap-2">
                                                    <Label htmlFor="student_email">
                                                        Email Murid
                                                    </Label>
                                                    <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                                                        Opsional
                                                    </span>
                                                </div>
                                                <Input
                                                    id="student_email"
                                                    type="email"
                                                    value={
                                                        formState.student_email
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'student_email',
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Kosongkan bila tidak ada"
                                                    className="h-11 rounded-xl font-mono"
                                                />
                                                <InputError
                                                    message={
                                                        errors?.student_email
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* 3. BIODATA ORANG TUA / WALI */}
                                    <div className="space-y-3 border-t border-[#E2E8F0] pt-5">
                                        <p className="text-xs font-bold tracking-wide text-[#0F172A] uppercase">
                                            3. Biodata Orang Tua / Wali Murid
                                        </p>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div className="grid gap-1.5">
                                                <Label htmlFor="guardian_name">
                                                    Nama Orang Tua / Wali
                                                </Label>
                                                <Input
                                                    id="guardian_name"
                                                    value={
                                                        formState.guardian_name
                                                    }
                                                    onChange={(e) =>
                                                        setField(
                                                            'guardian_name',
                                                            e.target.value,
                                                        )
                                                    }
                                                    required
                                                    placeholder="Nama lengkap orang tua / wali"
                                                    className="h-11 rounded-xl"
                                                />
                                                <InputError
                                                    message={
                                                        errors?.guardian_name
                                                    }
                                                />
                                            </div>

                                            <div className="grid gap-1.5">
                                                <Label htmlFor="guardian_phone">
                                                    Nomor HP Orang Tua / Wali
                                                </Label>
                                                <Input
                                                    id="guardian_phone"
                                                    type="tel"
                                                    value={
                                                        formState.guardian_phone
                                                    }
                                                    onChange={(e) =>
                                                        setField(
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
                                                        errors?.guardian_phone
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="staff_name">
                                            Nama Lengkap
                                        </Label>
                                        <Input
                                            id="staff_name"
                                            value={formState.name}
                                            onChange={(e) =>
                                                setField('name', e.target.value)
                                            }
                                            required
                                            className="h-11 rounded-xl"
                                        />
                                        <InputError message={errors?.name} />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="staff_email">
                                            Email Login
                                        </Label>
                                        <div className="relative">
                                            <Mail className="pointer-events-none absolute top-3.5 left-3.5 size-4 text-[#94A3B8]" />
                                            <Input
                                                id="staff_email"
                                                type="email"
                                                value={formState.email}
                                                onChange={(e) =>
                                                    setField(
                                                        'email',
                                                        e.target.value,
                                                    )
                                                }
                                                required
                                                className="h-11 rounded-xl pl-10 font-mono"
                                            />
                                        </div>
                                        <InputError message={errors?.email} />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="staff_phone">
                                            Nomor HP / WhatsApp
                                        </Label>
                                        <Input
                                            id="staff_phone"
                                            type="tel"
                                            value={formState.phone}
                                            onChange={(e) =>
                                                setField(
                                                    'phone',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Contoh: 0812xxxxxxxx"
                                            className="h-11 rounded-xl font-mono"
                                        />
                                        <InputError message={errors?.phone} />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="staff_birth_date">
                                            Tanggal Lahir
                                        </Label>
                                        <Input
                                            id="staff_birth_date"
                                            type="date"
                                            value={formState.birth_date}
                                            onChange={(e) =>
                                                setField(
                                                    'birth_date',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 rounded-xl font-mono"
                                        />
                                        <InputError
                                            message={errors?.birth_date}
                                        />
                                    </div>

                                    {user.role === 'mentor' && (
                                        <div className="grid gap-1.5 sm:col-span-2">
                                            <Label htmlFor="specialization">
                                                Bidang Spesialisasi Mengajar
                                            </Label>
                                            <Input
                                                id="specialization"
                                                value={formState.specialization}
                                                onChange={(e) =>
                                                    setField(
                                                        'specialization',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder="Contoh: Matematika & IPA SMP/SMA"
                                                className="h-11 rounded-xl"
                                            />
                                            <InputError
                                                message={errors?.specialization}
                                            />
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                            <Button
                                type="button"
                                variant="outline"
                                disabled={processing}
                                onClick={handleCancelEdit}
                                className="h-11 rounded-xl border-[#CBD5E1] px-5 font-semibold text-[#0F172A]"
                            >
                                Batal
                            </Button>
                            <Button
                                type="submit"
                                disabled={processing}
                                data-test="update-profile-button"
                                className="h-11 gap-2 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                            >
                                <Check className="size-4" />
                                <span>
                                    {processing
                                        ? 'Menyimpan Perubahan...'
                                        : 'Simpan Perubahan Profil'}
                                </span>
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    );
}

Profile.layout = {
    breadcrumbs: [
        {
            title: 'Profil Akun',
            href: edit(),
        },
    ],
};
