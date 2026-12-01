import { Form, Head, router } from '@inertiajs/react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { store } from '@/routes/password/confirm';

export default function ConfirmPassword() {
    const handleMobileBack = () => {
        if (typeof window !== 'undefined' && window.history.length > 1) {
            window.history.back();
            return;
        }
        router.visit('/dashboard');
    };

    return (
        <>
            <Head title="Konfirmasi Password" />

            <section className="max-w-xl rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.06)] sm:p-7">
                <div className="mb-5 flex items-start gap-3 border-b border-[#F1F5F9] pb-4">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0F172A]">
                        <ShieldCheck className="size-5 stroke-[2]" />
                    </span>
                    <div className="space-y-1">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            Konfirmasi Password Akun
                        </h2>
                        <p className="text-xs leading-relaxed text-[#64748B] sm:text-sm">
                            Masukkan password akun Anda saat ini sebelum
                            melanjutkan tindakan keamanan ini.
                        </p>
                    </div>
                </div>

                <Form {...store.form()} resetOnSuccess={['password']}>
                    {({ processing, errors }) => (
                        <div className="space-y-5">
                            <div className="grid gap-1.5">
                                <Label htmlFor="password">Password</Label>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    placeholder="Masukkan password Anda"
                                    autoComplete="current-password"
                                    className="h-11 rounded-xl"
                                    autoFocus
                                />

                                <InputError message={errors.password} />
                            </div>

                            <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center">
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
                                    className="h-11 w-full rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                                    disabled={processing}
                                    data-test="confirm-password-button"
                                >
                                    {processing
                                        ? 'Memverifikasi...'
                                        : 'Konfirmasi Password'}
                                </Button>
                            </div>
                        </div>
                    )}
                </Form>
            </section>
        </>
    );
}
