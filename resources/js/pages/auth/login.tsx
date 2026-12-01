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
                <div className="mb-4 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3.5 py-2.5 text-sm font-medium text-[#047857]">
                    {status}
                </div>
            )}

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-2">
                            <Label
                                htmlFor="email"
                                className="text-sm font-semibold text-[#0F172A]"
                            >
                                Email Akun Rubelia
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="R26110001@rubelia.com"
                                className="h-11 rounded-xl font-mono text-base sm:text-sm"
                            />
                            <InputError message={errors.email} />
                        </div>

                        <div className="grid gap-2">
                            <Label
                                htmlFor="password"
                                className="text-sm font-semibold text-[#0F172A]"
                            >
                                Password
                            </Label>
                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                tabIndex={2}
                                autoComplete="current-password"
                                placeholder="Contoh: 18032012"
                                className="h-11 rounded-xl text-base sm:text-sm"
                            />
                            <p className="text-xs leading-relaxed text-[#64748B]">
                                Password awal menggunakan tanggal lahir format{' '}
                                <span className="font-mono font-semibold text-[#334155]">
                                    ddmmyyyy
                                </span>{' '}
                                dan dapat diubah setelah masuk.
                            </p>
                            <InputError message={errors.password} />
                        </div>

                        <div className="flex min-h-[28px] items-center gap-2.5">
                            <Checkbox
                                id="remember"
                                name="remember"
                                tabIndex={3}
                            />
                            <Label
                                htmlFor="remember"
                                className="cursor-pointer text-sm font-medium text-[#475569]"
                            >
                                Tetap masuk di perangkat ini
                            </Label>
                        </div>

                        <Button
                            type="submit"
                            className="h-12 w-full rounded-xl bg-[#E2A829] text-sm font-bold text-[#0F172A] transition-transform hover:bg-[#CA8A04] active:scale-[0.99]"
                            tabIndex={4}
                            disabled={processing}
                            data-test="login-button"
                        >
                            {processing
                                ? 'Memverifikasi Akun...'
                                : 'Masuk ke Portal Rubelia'}
                        </Button>

                        <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#475569]">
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
