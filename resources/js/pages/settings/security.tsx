import { Form, Head } from '@inertiajs/react';
import { Check, KeyRound, LockKeyhole, ShieldCheck } from 'lucide-react';
import { useRef, useState } from 'react';
import SecurityController from '@/actions/App/Http/Controllers/Settings/SecurityController';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { edit } from '@/routes/security';

type Props = {
    passwordRules: string;
};

export default function Security(props: Props) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [passwordUpdated, setPasswordUpdated] = useState(false);

    const passwordInput = useRef<HTMLInputElement>(null);
    const currentPasswordInput = useRef<HTMLInputElement>(null);

    return (
        <>
            <Head title="Password & Keamanan" />

            <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_16px_32px_-16px_rgba(15,23,42,0.06)] sm:p-7">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#FEF9C3] text-[#0F172A]">
                            <KeyRound className="size-5 stroke-[2]" />
                        </span>
                        <div className="space-y-1">
                            <h2 className="font-display text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl">
                                Keamanan & Password Akun
                            </h2>
                            <p className="max-w-xl text-xs leading-relaxed text-[#64748B] sm:text-sm">
                                Jaga kerahasiaan akun portal Rubelia Anda.
                                Password awal menggunakan format tanggal lahir{' '}
                                <span className="font-mono font-semibold text-[#334155]">
                                    ddmmyyyy
                                </span>{' '}
                                apabila belum pernah diperbarui sebelumnya.
                            </p>
                        </div>
                    </div>

                    <Button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="h-11 w-full shrink-0 gap-2 rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                    >
                        <LockKeyhole className="size-4" />
                        <span>Ubah Password Akun</span>
                    </Button>
                </div>

                {passwordUpdated && (
                    <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] px-4 py-3 text-xs font-semibold text-[#047857]">
                        <ShieldCheck className="size-4 shrink-0" />
                        <span>
                            Password berhasil diperbarui dan siap digunakan saat
                            login berikutnya.
                        </span>
                    </div>
                )}
            </section>

            {/* MODAL POP-UP PERUBAHAN PASSWORD */}
            <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-md flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                    <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                        <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                            Form Perubahan Password
                        </DialogTitle>
                        <DialogDescription className="text-xs text-[#64748B]">
                            Masukkan password saat ini beserta password baru
                            minimal 8 karakter.
                        </DialogDescription>
                    </DialogHeader>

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
                        onSuccess={() => {
                            setIsModalOpen(false);
                            setPasswordUpdated(true);
                        }}
                        onError={(errors) => {
                            if (errors.password) {
                                passwordInput.current?.focus();
                            }

                            if (errors.current_password) {
                                currentPasswordInput.current?.focus();
                            }
                        }}
                        className="flex min-h-0 flex-1 flex-col"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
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

                                        <InputError
                                            message={errors.current_password}
                                        />
                                    </div>

                                    <div className="grid gap-1.5">
                                        <Label htmlFor="password">
                                            Password Baru
                                        </Label>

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
                                            message={
                                                errors.password_confirmation
                                            }
                                        />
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
                                        disabled={processing}
                                        data-test="update-password-button"
                                        className="h-11 gap-2 rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                    >
                                        <Check className="size-4" />
                                        <span>
                                            {processing
                                                ? 'Menyimpan...'
                                                : 'Simpan Password Baru'}
                                        </span>
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </DialogContent>
            </Dialog>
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
