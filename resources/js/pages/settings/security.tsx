import { Form, Head, router } from '@inertiajs/react';
import { ArrowLeft, Check, KeyRound, ShieldCheck } from 'lucide-react';
import { useRef } from 'react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/security';

type Props = {
    passwordRules: string;
};

export default function Security(props: Props) {
    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    const handleMobileBack = () => {
        if (typeof window !== 'undefined' && window.history.length > 1) {
            window.history.back();
            return;
        }
        router.visit('/dashboard');
    };

    return (
        <>
            <Head title="Password & Keamanan" />

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.06)] sm:p-7">
                <div className="mb-6 flex items-start gap-3 border-b border-[#F1F5F9] pb-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0F172A]">
                        <KeyRound className="size-5 stroke-[2]" />
                    </span>
                    <div className="space-y-1">
                        <h2 className="font-display text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
                            Form Perubahan Password
                        </h2>
                        <p className="text-xs leading-relaxed text-[#64748B] sm:text-sm">
                            Masukkan password saat ini (format tanggal lahir{' '}
                            <span className="font-mono font-semibold text-[#334155]">
                                ddmmyyyy
                            </span>{' '}
                            bila belum pernah diubah), lalu isi password baru
                            beserta konfirmasi password.
                        </p>
                    </div>
                </div>

                <Form
                    {...SecurityController.update.form()}
                    options={{
                        preserveScroll: true,
                    }}
                    resetOnError={[
                        'password',
                        'password_confirmation',
                        'current_password',
                    ]}
                    resetOnSuccess
                    onError={(errors) => {
                        if (errors.password) {
                            passwordInput.current?.focus();
                        }

                        if (errors.current_password) {
                            currentPasswordInput.current?.focus();
                        }
                    }}
                    className="max-w-xl space-y-5"
                >
                    {({ errors, processing, recentlySuccessful }) => (
                        <>
                            <div className="grid gap-1.5">
                                <Label htmlFor="current_password">
                                    Password Saat Ini
                                </Label>

                                <PasswordInput
                                    id="current_password"
                                    ref={currentPasswordInput}
                                    name="current_password"
                                    required
                                    className="h-11 rounded-xl"
                                    autoComplete="current-password"
                                    placeholder="Masukkan password saat ini"
                                />

                                <InputError message={errors.current_password} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="password">Password Baru</Label>

                                <PasswordInput
                                    id="password"
                                    ref={passwordInput}
                                    name="password"
                                    required
                                    className="h-11 rounded-xl"
                                    autoComplete="new-password"
                                    placeholder="Minimal 8 karakter"
                                    passwordrules={props.passwordRules}
                                />

                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="password_confirmation">
                                    Konfirmasi Password Baru
                                </Label>

                                <PasswordInput
                                    id="password_confirmation"
                                    name="password_confirmation"
                                    required
                                    className="h-11 rounded-xl"
                                    autoComplete="new-password"
                                    placeholder="Ulangi password baru yang sama"
                                    passwordrules={props.passwordRules}
                                />

                                <InputError
                                    message={errors.password_confirmation}
                                />
                            </div>

                            {recentlySuccessful && (
                                <div className="flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-3.5 py-2.5 text-xs font-semibold text-[#047857]">
                                    <ShieldCheck className="size-4 shrink-0" />
                                    <span>
                                        Password berhasil diperbarui dan siap
                                        digunakan saat login berikutnya.
                                    </span>
                                </div>
                            )}

                            <div className="flex flex-col-reverse gap-2.5 pt-2 sm:flex-row sm:items-center">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={handleMobileBack}
                                    className="h-11 w-full gap-2 rounded-xl border-[#CBD5E1] font-semibold text-[#0F172A] md:hidden"
                                >
                                    <ArrowLeft className="size-4" />
                                    <span>Kembali</span>
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    data-test="update-password-button"
                                    className="h-11 w-full gap-2 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                                >
                                    <Check className="size-4" />
                                    <span>
                                        {processing
                                            ? 'Menyimpan Password...'
                                            : 'Simpan Password Baru'}
                                    </span>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </section>
        </>
    );
}

Security.layout = {
    breadcrumbs: [
        {
            title: 'Password & Keamanan',
            href: edit(),
        },
    ],
};
