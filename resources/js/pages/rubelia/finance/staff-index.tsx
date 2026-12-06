import { Head, router, useForm } from '@inertiajs/react';
import {
    Banknote,
    CalendarPlus,
    Check,
    Download,
    ExternalLink,
    FileSpreadsheet,
    Plus,
    Receipt,
    X,
} from 'lucide-react';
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
import { formatRupiah } from '@/lib/rubelia';

type PendingPayment = {
    id: number;
    payment_code: string;
    total_amount: number;
    proof_path?: string | null;
    paid_at?: string | null;
    student?: {
        student_code: string;
        user?: { name: string };
        education_level?: { name: string };
    };
    invoices: {
        id: number;
        invoice_number: string;
        billing_period: string;
        amount: number;
    }[];
};

type Props = {
    month: string;
    pendingPayments: PendingPayment[];
    recentPayments: {
        id: number;
        payment_code: string;
        method: string;
        total_amount: number;
        status: string;
        student?: { user?: { name: string } };
        verifier?: { name: string };
    }[];
    unpaidInvoices: {
        id: number;
        invoice_number: string;
        billing_period: string;
        amount: number;
        student_id: number;
        student?: {
            student_code: string;
            user?: { name: string };
            education_level?: { name: string };
        };
    }[];
    transactions: {
        id: number;
        transaction_code: string;
        type: 'income' | 'expense';
        category: string;
        amount: number;
        transaction_date: string;
        description: string;
        creator?: { name: string };
    }[];
    summary: {
        incomeTotal: number;
        expenseTotal: number;
        netBalance: number;
        unpaidCount: number;
        unpaidSum: number;
    };
};

export default function StaffFinanceIndex({
    month,
    pendingPayments,
    recentPayments,
    unpaidInvoices,
    transactions,
    summary,
}: Props) {
    const [showBillModal, setShowBillModal] = useState(false);
    const [showCashModal, setShowCashModal] = useState(false);
    const [rejectingPayment, setRejectingPayment] =
        useState<PendingPayment | null>(null);
    const [rejectReason, setRejectReason] = useState('');

    const billForm = useForm({
        billing_period: month,
    });

    const cashForm = useForm({
        type: 'expense' as 'income' | 'expense',
        category: 'operasional',
        amount: 0,
        transaction_date: new Date().toISOString().slice(0, 10),
        description: '',
    });

    return (
        <>
            <Head title="Verifikasi SPP & Keuangan Rubelia" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                    <div>
                        <h1 className="font-display text-[clamp(1.5rem,2.5vw,2rem)] leading-tight font-bold tracking-tight text-[#0F172A]">
                            Verifikasi SPP & Buku Kas Keuangan Rubelia
                        </h1>
                        <p className="text-sm text-[#475569]">
                            Kelola verifikasi bukti transfer wali murid,
                            pelunasan tunai di tempat, serta arus kas masuk dan
                            keluar.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            type="button"
                            onClick={() => setShowCashModal(true)}
                            className="h-11 rounded-xl bg-[#E2A829] px-4 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                        >
                            <Plus className="mr-1.5 size-4" />
                            Catat Kas Masuk / Keluar
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setShowBillModal(true)}
                            className="h-11 rounded-xl"
                        >
                            <CalendarPlus className="mr-1.5 size-4" />
                            Terbitkan Tagihan SPP
                        </Button>
                        <Input
                            type="month"
                            value={month}
                            onChange={(e) =>
                                router.get(
                                    '/finance',
                                    { month: e.target.value },
                                    { preserveState: true },
                                )
                            }
                            className="h-11 w-40 rounded-xl bg-white font-mono"
                        />
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href={`/exports/finance/pdf?month=${month}`}>
                                <Download className="mr-1.5 size-4" />
                                Kas PDF
                            </a>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-11 rounded-xl"
                        >
                            <a href={`/exports/finance/excel?month=${month}`}>
                                <FileSpreadsheet className="mr-1.5 size-4" />
                                Kas Excel
                            </a>
                        </Button>
                    </div>
                </div>

                {/* MODAL TERBITKAN TAGIHAN SPP BULANAN */}
                <Dialog open={showBillModal} onOpenChange={setShowBillModal}>
                    <DialogContent className="w-[calc(100%-1.5rem)] max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                Terbitkan Tagihan SPP Bulanan
                            </DialogTitle>
                            <DialogDescription className="text-xs text-[#64748B]">
                                Menerbitkan tagihan SPP bagi seluruh murid aktif
                                yang belum memiliki tagihan pada periode
                                terpilih.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                billForm.post('/finance/generate-bills', {
                                    preserveScroll: true,
                                    onSuccess: () => setShowBillModal(false),
                                });
                            }}
                        >
                            <div className="space-y-4 px-5 py-5 sm:px-6">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="bill_period">
                                        Pilih Periode Bulan SPP
                                    </Label>
                                    <Input
                                        id="bill_period"
                                        type="month"
                                        value={billForm.data.billing_period}
                                        onChange={(e) =>
                                            billForm.setData(
                                                'billing_period',
                                                e.target.value,
                                            )
                                        }
                                        required
                                        className="h-11 rounded-xl font-mono"
                                    />
                                    <InputError
                                        message={billForm.errors.billing_period}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowBillModal(false)}
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={billForm.processing}
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    {billForm.processing
                                        ? 'Menerbitkan...'
                                        : 'Terbitkan Tagihan'}
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* MODAL CATAT PEMASUKAN / PENGELUARAN KAS */}
                <Dialog open={showCashModal} onOpenChange={setShowCashModal}>
                    <DialogContent className="flex max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-lg flex-col gap-0 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                Catat Kas Masuk / Keluar Operasional
                            </DialogTitle>
                            <DialogDescription className="text-xs text-[#64748B]">
                                Catat pengeluaran operasional, pembayaran gaji
                                mentor, atau pemasukan lain ke dalam Buku Kas.
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                cashForm.post('/finance/transactions', {
                                    preserveScroll: true,
                                    onSuccess: () => {
                                        cashForm.reset('amount', 'description');
                                        setShowCashModal(false);
                                    },
                                });
                            }}
                            className="flex min-h-0 flex-1 flex-col"
                        >
                            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
                                <div className="grid gap-3.5 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label>Jenis Arus Kas</Label>
                                        <select
                                            value={cashForm.data.type}
                                            onChange={(e) =>
                                                cashForm.setData(
                                                    'type',
                                                    e.target.value as
                                                        | 'income'
                                                        | 'expense',
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="expense">
                                                Pengeluaran (Kas Keluar)
                                            </option>
                                            <option value="income">
                                                Pemasukan Lainnya (Kas Masuk)
                                            </option>
                                        </select>
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Kategori</Label>
                                        <select
                                            value={cashForm.data.category}
                                            onChange={(e) =>
                                                cashForm.setData(
                                                    'category',
                                                    e.target.value,
                                                )
                                            }
                                            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3 text-sm"
                                        >
                                            <option value="operasional">
                                                Operasional (Listrik, ATK, Air)
                                            </option>
                                            <option value="gaji_mentor">
                                                Honor / Gaji Mentor
                                            </option>
                                            <option value="spp">SPP</option>
                                            <option value="lainnya">
                                                Lainnya
                                            </option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid gap-3.5 sm:grid-cols-2">
                                    <div className="grid gap-1.5">
                                        <Label>Nominal (Rp)</Label>
                                        <Input
                                            type="number"
                                            min={1}
                                            value={cashForm.data.amount || ''}
                                            onChange={(e) =>
                                                cashForm.setData(
                                                    'amount',
                                                    Number(e.target.value),
                                                )
                                            }
                                            required
                                            placeholder="Contoh: 150000"
                                            className="h-11 rounded-xl font-mono"
                                        />
                                        <InputError
                                            message={cashForm.errors.amount}
                                        />
                                    </div>
                                    <div className="grid gap-1.5">
                                        <Label>Tanggal Transaksi</Label>
                                        <Input
                                            type="date"
                                            value={
                                                cashForm.data.transaction_date
                                            }
                                            onChange={(e) =>
                                                cashForm.setData(
                                                    'transaction_date',
                                                    e.target.value,
                                                )
                                            }
                                            required
                                            className="h-11 rounded-xl font-mono"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-1.5">
                                    <Label>Keterangan</Label>
                                    <Input
                                        value={cashForm.data.description}
                                        onChange={(e) =>
                                            cashForm.setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        required
                                        placeholder="Contoh: Pembelian spidol papan tulis & kertas HVS..."
                                        className="h-11 rounded-xl"
                                    />
                                    <InputError
                                        message={cashForm.errors.description}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowCashModal(false)}
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={cashForm.processing}
                                    className="h-11 rounded-xl bg-[#E2A829] px-6 font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                >
                                    <Plus className="mr-1.5 size-4" />
                                    Simpan Catatan Kas
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* MODAL PENOLAKAN BUKTI TRANSFER */}
                <Dialog
                    open={rejectingPayment !== null}
                    onOpenChange={(open) => {
                        if (!open) {
                            setRejectingPayment(null);
                            setRejectReason('');
                        }
                    }}
                >
                    <DialogContent className="w-[calc(100%-1.5rem)] max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-0 shadow-[0_24px_56px_-14px_rgba(15,23,42,0.32)] sm:rounded-3xl">
                        <DialogHeader className="border-b border-[#E2E8F0] px-5 py-4 pr-12 text-left sm:px-6 sm:py-5">
                            <DialogTitle className="font-display text-lg font-bold text-[#0F172A]">
                                Tolak Bukti Transfer SPP
                            </DialogTitle>
                            <DialogDescription className="text-xs text-[#64748B]">
                                {rejectingPayment?.student?.user?.name} —{' '}
                                {formatRupiah(
                                    rejectingPayment?.total_amount ?? 0,
                                )}
                            </DialogDescription>
                        </DialogHeader>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                if (!rejectingPayment) return;
                                router.post(
                                    `/finance/payments/${rejectingPayment.id}/verify`,
                                    {
                                        decision: 'rejected',
                                        rejection_note:
                                            rejectReason ||
                                            'Nominal atau bukti transfer belum sesuai.',
                                    },
                                    {
                                        preserveScroll: true,
                                        onSuccess: () => {
                                            setRejectingPayment(null);
                                            setRejectReason('');
                                        },
                                    },
                                );
                            }}
                        >
                            <div className="space-y-3 px-5 py-5 sm:px-6">
                                <Label>Alasan Penolakan untuk Wali Murid</Label>
                                <textarea
                                    rows={3}
                                    value={rejectReason}
                                    onChange={(e) =>
                                        setRejectReason(e.target.value)
                                    }
                                    required
                                    placeholder="Contoh: Nominal belum sesuai tagihan atau foto struk buram..."
                                    className="w-full rounded-xl border border-[#CBD5E1] p-3 text-sm"
                                />
                            </div>

                            <div className="flex flex-col-reverse gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 sm:flex-row sm:justify-end sm:px-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setRejectingPayment(null)}
                                    className="h-11 rounded-xl bg-white px-5 font-semibold text-[#0F172A]"
                                >
                                    Batal
                                </Button>
                                <Button
                                    type="submit"
                                    className="h-11 rounded-xl bg-[#BE123C] px-6 font-semibold text-white hover:bg-[#9F1239]"
                                >
                                    Tolak Bukti Transfer
                                </Button>
                            </div>
                        </form>
                    </DialogContent>
                </Dialog>

                <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                        <p className="text-xs font-semibold text-[#64748B]">
                            PEMASUKAN ({month})
                        </p>
                        <p className="mt-2 font-mono text-2xl font-bold text-[#047857]">
                            {formatRupiah(summary.incomeTotal)}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                        <p className="text-xs font-semibold text-[#64748B]">
                            PENGELUARAN ({month})
                        </p>
                        <p className="mt-2 font-mono text-2xl font-bold text-[#BE123C]">
                            {formatRupiah(summary.expenseTotal)}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#0F172A] p-5 text-white">
                        <p className="text-xs font-semibold text-slate-300">
                            SALDO BERSIH ({month})
                        </p>
                        <p className="mt-2 font-mono text-2xl font-bold text-[#E2A829]">
                            {formatRupiah(summary.netBalance)}
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5">
                        <p className="text-xs font-semibold text-[#64748B]">
                            PIUTANG SPP BELUM BAYAR
                        </p>
                        <p className="mt-2 font-mono text-xl font-bold text-[#0F172A]">
                            {formatRupiah(summary.unpaidSum)}
                        </p>
                        <p className="text-xs text-[#64748B]">
                            {summary.unpaidCount} tagihan terbuka
                        </p>
                    </div>
                </section>

                <section className="rounded-2xl border-2 border-[#0F172A] bg-white p-5 sm:p-6">
                    <div>
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            Antrean Verifikasi Bukti Transfer SPP (
                            {pendingPayments.length})
                        </h2>
                        <p className="text-xs text-[#64748B]">
                            Cek kesesuaian nominal bukti transfer sebelum
                            menekan ACC Lunas. Jika ditolak, tagihan kembali ke
                            daftar belum dibayar.
                        </p>
                    </div>

                    <div className="mt-4 space-y-3">
                        {pendingPayments.length === 0 ? (
                            <p className="rounded-xl bg-[#F8FAFC] p-6 text-center text-sm text-[#64748B]">
                                Tidak ada antrean bukti transfer yang menunggu
                                verifikasi.
                            </p>
                        ) : (
                            pendingPayments.map((p) => (
                                <div
                                    key={p.id}
                                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E8F0] p-4 sm:flex-row sm:items-center"
                                >
                                    <div>
                                        <p className="font-semibold text-[#0F172A]">
                                            {p.student?.user?.name}{' '}
                                            <span className="font-mono text-xs text-[#64748B]">
                                                ({p.student?.student_code} -{' '}
                                                {
                                                    p.student?.education_level
                                                        ?.name
                                                }
                                                )
                                            </span>
                                        </p>
                                        <p className="font-mono text-sm font-bold text-[#0F172A]">
                                            Total Transfer:{' '}
                                            {formatRupiah(p.total_amount)} |
                                            Bulan:{' '}
                                            {p.invoices
                                                .map((i) => i.billing_period)
                                                .join(', ')}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        {p.proof_path && (
                                            <a
                                                href={
                                                    p.proof_path.startsWith(
                                                        'http',
                                                    )
                                                        ? p.proof_path
                                                        : `/storage/${p.proof_path}`
                                                }
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#0F172A] hover:bg-[#E2E8F0]"
                                            >
                                                <ExternalLink className="size-3.5" />
                                                Lihat Bukti
                                            </a>
                                        )}

                                        <Button
                                            type="button"
                                            size="sm"
                                            onClick={() =>
                                                router.post(
                                                    `/finance/payments/${p.id}/verify`,
                                                    { decision: 'approved' },
                                                    { preserveScroll: true },
                                                )
                                            }
                                            className="h-11 rounded-xl bg-[#E2A829] font-semibold text-[#0F172A] hover:bg-[#CA8A04]"
                                        >
                                            <Check className="mr-1.5 size-4" />
                                            ACC Lunas
                                        </Button>

                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => {
                                                setRejectingPayment(p);
                                                setRejectReason('');
                                            }}
                                            className="h-11 rounded-xl border-[#FECDD3] bg-[#FFF1F2] text-[#BE123C]"
                                        >
                                            <X className="mr-1 size-4" />
                                            Tolak
                                        </Button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </section>

                <div className="grid items-start gap-6 lg:grid-cols-2">
                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <h2 className="font-display text-lg font-bold text-[#0F172A]">
                            Pelunasan SPP Tunai di Tempat (
                            {unpaidInvoices.length})
                        </h2>
                        <div className="max-h-96 divide-y divide-[#F1F5F9] overflow-y-auto">
                            {unpaidInvoices.length === 0 ? (
                                <p className="py-6 text-center text-sm text-[#64748B]">
                                    Semua tagihan SPP sudah lunas.
                                </p>
                            ) : (
                                unpaidInvoices.map((inv) => (
                                    <div
                                        key={inv.id}
                                        className="flex items-center justify-between gap-2 py-3"
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-[#0F172A]">
                                                {inv.student?.user?.name}{' '}
                                                <span className="font-mono text-xs text-[#64748B]">
                                                    ({inv.billing_period})
                                                </span>
                                            </p>
                                            <p className="font-mono text-xs text-[#475569]">
                                                {formatRupiah(inv.amount)}
                                            </p>
                                        </div>
                                        <Button
                                            type="button"
                                            size="sm"
                                            variant="outline"
                                            onClick={() => {
                                                if (
                                                    confirm(
                                                        `Lunasi tunai SPP ${inv.billing_period} untuk ${inv.student?.user?.name}?`,
                                                    )
                                                ) {
                                                    router.post(
                                                        '/finance/pay-cash',
                                                        {
                                                            invoice_ids: [
                                                                inv.id,
                                                            ],
                                                        },
                                                    );
                                                }
                                            }}
                                            className="h-11 rounded-xl text-xs font-semibold"
                                        >
                                            <Banknote className="mr-1.5 size-3.5 text-[#047857]" />
                                            Lunasi Tunai
                                        </Button>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="border-t border-[#F1F5F9] pt-4">
                            <h3 className="font-display text-sm font-bold text-[#0F172A]">
                                Pembayaran Terverifikasi Terbaru
                            </h3>
                            <div className="mt-2 space-y-2">
                                {recentPayments.slice(0, 6).map((rp) => (
                                    <div
                                        key={rp.id}
                                        className="flex items-center justify-between text-xs"
                                    >
                                        <span>
                                            <strong>
                                                {rp.student?.user?.name}
                                            </strong>{' '}
                                            —{' '}
                                            <span className="font-mono">
                                                {formatRupiah(rp.total_amount)}
                                            </span>{' '}
                                            ({rp.status})
                                        </span>
                                        {rp.status === 'approved' && (
                                            <a
                                                href={`/payments/${rp.id}/receipt`}
                                                className="inline-flex items-center gap-1 font-semibold text-[#0F172A] underline"
                                            >
                                                <Receipt className="size-3" />{' '}
                                                Kuitansi
                                            </a>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-2">
                            <h2 className="font-display text-lg font-bold text-[#0F172A]">
                                Riwayat Arus Buku Kas ({month})
                            </h2>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setShowCashModal(true)}
                                className="h-11 rounded-xl text-xs font-semibold"
                            >
                                <Plus className="mr-1 size-3.5" />
                                Tambah Kas
                            </Button>
                        </div>

                        <div className="max-h-[420px] divide-y divide-[#F1F5F9] overflow-y-auto">
                            {transactions.length === 0 ? (
                                <p className="py-8 text-center text-sm text-[#64748B]">
                                    Belum ada catatan arus kas pada bulan ini.
                                </p>
                            ) : (
                                transactions.map((t) => (
                                    <div
                                        key={t.id}
                                        className="flex items-center justify-between py-3 text-xs"
                                    >
                                        <div>
                                            <p className="font-semibold text-[#0F172A]">
                                                {t.description}
                                            </p>
                                            <p className="font-mono text-[#64748B]">
                                                {t.transaction_date} |{' '}
                                                {t.category.toUpperCase()}
                                            </p>
                                        </div>
                                        <span
                                            className={`font-mono font-bold ${
                                                t.type === 'income'
                                                    ? 'text-[#047857]'
                                                    : 'text-[#BE123C]'
                                            }`}
                                        >
                                            {t.type === 'income' ? '+' : '-'}{' '}
                                            {formatRupiah(t.amount)}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
