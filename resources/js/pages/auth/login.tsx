import { Form, Head } from '@inertiajs/react';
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
};

export default function Login({ status }: Props) {
    return (
        <>
            <Head title="Masuk Akun Rubelia" />

            {status && (
                <div className="mb-3.5 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-medium text-[#047857] sm:mb-4 sm:text-sm">
                    {status}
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
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="Contoh NIM@rubelia.com"
                                className="h-11 rounded-[11px] border-[#CBD5E1] px-3.5 text-base shadow-none placeholder:font-sans placeholder:text-[13px] placeholder:text-[#94A3B8] sm:rounded-xl sm:text-[13.5px]"
                            />
                            <InputError message={errors.email} />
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
                                required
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
                            disabled={processing}
                            data-test="login-button"
                        >
                            {processing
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
