import { Head, useForm } from '@inertiajs/react';
import { BellPlus, BellRing, Send } from 'lucide-react';
import { useState } from 'react';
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
import { roleLabel } from '@/lib/rubelia';

type Props = {
    broadcasts: {
        id: number;
        title: string;
        body: string;
        target_role: string;
        sent_count: number;
        created_at: string;
        creator?: { name: string };
    }[];
    subscriberCount: number;
};

export default function BroadcastsIndex({
    broadcasts,
    subscriberCount,
}: Props) {
    const [modalOpen, setModalOpen] = useState(false);

    const form = useForm({
        title: '',
        body: '',
        target_role: 'all',
    });

    return (
        <>
            <Head title="Broadcast Notifikasi Layar HP" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Broadcast Pengumuman & Notifikasi Layar HP
                        </h1>
                        <p className="text-sm text-[#475569]">
                            Pesan dikirim langsung ke bar notifikasi layar HP
                            pengguna yang mengaktifkan tombol Notif HP (
                            {subscriberCount} perangkat aktif).
                        </p>
                    </div>

                    <Button
                        type="button"
                        onClick={() => setModalOpen(true)}
                        className="h-11 w-full rounded-xl bg-[#E2A829] px-5 font-semibold text-[#0F172A] hover:bg-[#CA8A04] sm:w-auto"
                    >
                        <BellPlus className="mr-1.5 size-4" />
                        Buat Broadcast Baru
                    </Button>
                </div>

                <Dialog open={modalOpen} onOpenChange={setModalOpen}>
                    <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] bg-white px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                Kirim Pengumuman Broadcast Baru
                            </DialogTitle>
                            <DialogDescription className="text-xs text-[#64748B]">
                                Pilih target penerima, judul, dan isi pesan yang
                                akan dikirim ke perangkat aktif.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                form.post('/broadcasts', {
                                    preserveScroll: true,
                                    onSuccess: () => {
                                        form.reset('title', 'body');
                                        setModalOpen(false);
                                    },
                                });
                            }}
                            className="flex min-h-0 flex-1 flex-col"
                        >
                            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                                <div className="grid gap-1.5">
                                    <Label>Tujuan Penerima</Label>
                                    <select
                                        value={form.data.target_role}
                                        onChange={(e) =>
                                            form.setData(
                                                'target_role',
                                                e.target.value,
                                            )
                                        }
                                        className="h-11 rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                    >
                                        <option value="all">
                                            Semua Pengguna (Murid/Wali, Mentor,
                                            Admin)
                                        </option>
                                        <option value="student">
                                            Khusus Murid / Wali Murid
                                        </option>
                                        <option value="mentor">
                                            Khusus Mentor
                                        </option>
                                        <option value="admin">
                                            Khusus Admin / Staff
                                        </option>
                                    </select>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label>Judul Notifikasi</Label>
                                    <Input
                                        value={form.data.title}
                                        onChange={(e) =>
                                            form.setData(
                                                'title',
                                                e.target.value,
                                            )
                                        }
                                        required
                                        placeholder="Contoh: Informasi Libur Nasional & Jadwal Pengganti"
                                        className="h-11 rounded-xl"
                                    />
                                    <InputError message={form.errors.title} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label>Isi Pesan Broadcast</Label>
                                    <textarea
                                        rows={4}
                                        value={form.data.body}
                                        onChange={(e) =>
                                            form.setData('body', e.target.value)
                                        }
                                        required
                                        placeholder="Tulis pesan singkat dan jelas untuk muncul di layar HP..."
                                        className="rounded-xl border border-[#CBD5E1] p-3 text-sm"
                                    />
                                    <InputError message={form.errors.body} />
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setModalOpen(false)}
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={form.processing}
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    <Send className="mr-1.5 size-4" />
                                    {form.processing
                                        ? 'Mengirim...'
                                        : 'Kirim Broadcast Sekarang'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                    <h2 className="font-display text-lg font-bold text-[#0F172A]">
                        Riwayat Broadcast Terkirim
                    </h2>
                    <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {broadcasts.length === 0 ? (
                            <p className="col-span-full py-6 text-center text-sm text-[#64748B]">
                                Belum ada pengumuman broadcast yang dikirim.
                            </p>
                        ) : (
                            broadcasts.map((b) => (
                                <div
                                    key={b.id}
                                    className="rounded-xl border border-[#E2E8F0] p-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 rounded bg-[#FFF1F2] px-2.5 py-0.5 text-xs font-semibold text-[#BE123C]">
                                            <BellRing className="size-3" />
                                            Target:{' '}
                                            {b.target_role === 'all'
                                                ? 'Semua Peran'
                                                : roleLabel(b.target_role)}
                                        </span>
                                        <span className="font-mono text-xs text-[#64748B]">
                                            Terkirim ke {b.sent_count} perangkat
                                            HP
                                        </span>
                                    </div>
                                    <p className="mt-2 font-semibold text-[#0F172A]">
                                        {b.title}
                                    </p>
                                    <p className="mt-1 text-sm text-[#475569]">
                                        {b.body}
                                    </p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
