import { Form, Head } from '@inertiajs/react';
import { ShieldAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { store } from '@/routes/login';

type Props = {
    status?: string;
    canResetPassword?: boolean;
    lockoutSeconds?: number;
};

function formatCountdown(totalSec: number): string {
    const mins = Math.floor(totalSec / 60)
        .toString()
        .padStart(2, '0');
    const secs = (totalSec % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
}

export default function Login({ status, lockoutSeconds = 0 }: Props) {
    const [remainingSeconds, setRemainingSeconds] = useState(lockoutSeconds);

    useEffect(() => {
        setRemainingSeconds(lockoutSeconds);
    }, [lockoutSeconds]);

    useEffect(() => {
        if (remainingSeconds <= 0) return;

        const timer = window.setInterval(() => {
            setRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
        }, 1000);

        return () => window.clearInterval(timer);
    }, [remainingSeconds > 0]);

    const isLocked = remainingSeconds > 0;

    return (
        <>
            <Head title="Masuk Akun Rubelia" />

            {status && (
                <div className="mb-3.5 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-medium text-[#047857] sm:mb-4 sm:text-sm">
                    {status}
                </div>
            )}

            {isLocked && (
                <div
                    role="alert"
                    className="mb-3.5 flex items-start gap-2.5 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] px-3.5 py-3 text-xs leading-relaxed text-[#BE123C] sm:mb-4"
                >
                    <ShieldAlert className="mt-0.5 size-4 shrink-0" />
                    <div className="min-w-0 flex-1">
                        <p className="font-semibold">
                            Akses Login Dikunci Sementara
                        </p>
                        <p className="mt-0.5 text-[11.5px]">
                            Batas percobaan gagal terlampaui. Silakan tunggu{' '}
                            <span className="rounded bg-white/80 px-1.5 py-0.5 font-mono font-bold text-[#9F1239]">
                                {formatCountdown(remainingSeconds)}
                            </span>{' '}
                            sebelum mencoba kembali.
                        </p>
                    </div>
                </div>
            )}

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-3.5 sm:gap-4"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="email"
                                className="text-[12.5px] font-semibold text-[#0F172A] sm:text-[13px]"
                            >
                                Email
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                maxLength={120}
                                required
                                autoFocus
                                disabled={isLocked}
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="Contoh NIM@rubelia.com"
                                className="h-11 rounded-[11px] border-[#CBD5E1] px-3.5 text-base shadow-none placeholder:font-sans placeholder:text-[13px] placeholder:text-[#94A3B8] sm:rounded-xl sm:text-[13.5px]"
                            />
                            {!isLocked && <InputError message={errors.email} />}
                        </div>

                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="password"
                                className="text-[12.5px] font-semibold text-[#0F172A] sm:text-[13px]"
                            >
                                Password
                            </Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                maxLength={128}
                                required
                                disabled={isLocked}
                                tabIndex={2}
                                autoComplete="current-password"
                                placeholder="Masukkan kata sandi anda"
                                className="h-11 rounded-[11px] border-[#CBD5E1] pl-3.5 text-base shadow-none placeholder:text-[13px] placeholder:text-[#94A3B8] sm:rounded-xl sm:text-[13.5px]"
                            />
                            <InputError message={errors.password} />
                        </div>

                        <div className="flex min-h-[32px] items-center gap-2.5">
                            <Checkbox
                                id="remember"
                                name="remember"
                                disabled={isLocked}
                                tabIndex={3}
                                className="size-4 rounded-[5px] border-[#CBD5E1]"
                            />
                            <Label
                                htmlFor="remember"
                                className="cursor-pointer py-1 text-[12.5px] font-medium text-[#334155] sm:text-[13px]"
                            >
                                Tetap masuk di perangkat ini
                            </Label>
                        </div>

                        <Button
                            type="submit"
                            className="h-11 w-full rounded-[11px] bg-[#E2A829] text-[13px] font-semibold text-[#0F172A] shadow-none transition-transform hover:bg-[#CA8A04] active:scale-[0.99] sm:rounded-xl sm:text-[13.5px]"
                            tabIndex={4}
                            disabled={processing || isLocked}
                            data-test="login-button"
                        >
                            {isLocked
                                ? `Tunggu ${formatCountdown(remainingSeconds)}`
                                : processing
                                  ? 'Memverifikasi Akun...'
                                  : 'Masuk ke Portal Rubelia'}
                        </Button>

                        <div className="rounded-[11px] border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-[11px] leading-[1.55] text-[#475569] sm:rounded-xl sm:py-3 sm:text-[11.5px]">
                            Belum memiliki akun atau lupa password? Silakan
                            hubungi petugas Admin di lokasi Bimbingan Belajar
                            Rubelia.
                        </div>
                    </>
                )}
            </Form>
        </>
    );
}

Login.layout = {
    title: 'Masuk ke Akun Anda',
    description: 'Gunakan email resmi Rubelia yang diberikan saat pendaftaran.',
};
