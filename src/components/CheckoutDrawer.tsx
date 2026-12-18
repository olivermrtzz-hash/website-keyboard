import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { formatRupiah } from '../data/products';

type CheckoutDrawerProps = {
  open: boolean;
  onClose: () => void;
  onComplete: () => void;
};

const SHIPPING_OPTIONS = [
  { id: 'jne', label: 'JNE REG', price: 35000, note: '1-3 hari kerja' },
  { id: 'jnt', label: 'J&T Express', price: 28000, note: '1-2 hari kerja' },
  { id: 'instant', label: 'Instant Courier', price: 75000, note: 'Sama hari' },
];

const PAYMENT_METHODS = [
  { id: 'qris', label: 'QRIS', detail: 'Pembayaran instan via scan QR', icon: 'qr_code' },
  { id: 'va', label: 'Virtual Account', detail: 'BCA, Mandiri, BNI', icon: 'account_balance' },
  { id: 'ewallet', label: 'E-Wallet', detail: 'GoPay / OVO / DANA', icon: 'account_balance_wallet' },
];

export const CheckoutDrawer = ({ open, onClose, onComplete }: CheckoutDrawerProps) => {
  const [step, setStep] = useState<'form' | 'payment' | 'success'>('form');
  const [shippingId, setShippingId] = useState('jne');
  const [paymentId, setPaymentId] = useState('qris');
  const [formData, setFormData] = useState({ name: '', whatsapp: '', address: '' });
  const [subtotal, _setSubtotal] = useState(0);
  const [_setItemCount] = useState(0);

  const shipping = SHIPPING_OPTIONS.find((s) => s.id === shippingId);
  const shippingCost = shipping?.price ?? 0;
  const grandTotal = subtotal + shippingCost;

  const handleCheckout = () => {
    if (!formData.name || !formData.whatsapp || !formData.address) return;
    setStep('payment');
  };

  const handlePay = () => {
    setStep('success');
  };

  const invoiceId = `KV-${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;

  if (!open) return null;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-inverse-surface/40 backdrop-blur-sm" onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface-container-lowest border-l border-outline-variant shadow-xl"
          >
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-outline-variant/50">
                <h2 className="font-sans text-lg font-bold text-on-surface">
                  {step === 'success' ? 'Pembayaran Berhasil' : step === 'payment' ? 'Pilih Pembayaran' : 'Checkout & Pembayaran'}
                </h2>
                <button type="button" onClick={onClose} className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer" aria-label="Tutup">
                  <span className="material-symbols-outlined text-base" aria-hidden="true">close</span>
                </button>
              </div>

              <div className="flex-1 overflow-y-auto no-scrollbar px-gutter-lg py-gutter-md">
                {step === 'form' && (
                  <div className="space-y-gutter-md">
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-on-surface mb-gutter-md">Data Pengiriman</h3>
                      <div className="space-y-gutter-sm">
                        <input
                          type="text"
                          placeholder="Nama Penerima"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-gutter-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-accent focus:outline-none transition-colors font-sans text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Nomor WhatsApp"
                          value={formData.whatsapp}
                          onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                          className="w-full px-gutter-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-accent focus:outline-none transition-colors font-sans text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Alamat Lengkap"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          className="w-full px-gutter-md py-2.5 rounded-lg bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-accent focus:outline-none transition-colors font-sans text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-sans text-sm font-semibold text-on-surface mb-gutter-md">Pilihan Kurir</h3>
                      <div className="space-y-gutter-xs">
                        {SHIPPING_OPTIONS.map((s) => (
                          <label
                            key={s.id}
                            onClick={() => setShippingId(s.id)}
                            className={`cursor-pointer flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg border transition-colors ${shippingId === s.id ? 'bg-accent/10 border-accent text-accent' : 'bg-transparent border-transparent hover:bg-surface-container hover:text-on-surface'}`}
                          >
                            <input type="radio" name="shipping" checked={shippingId === s.id} onChange={() => setShippingId(s.id)} className="hidden" />
                            <div className="flex-1">
                              <span className="font-sans text-sm font-medium text-on-surface">{s.label}</span>
                              <span className="font-sans text-xs text-on-surface-variant">{s.note}</span>
                            </div>
                            <span className="font-sans text-sm font-bold text-accent">{formatRupiah(s.price)}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pt-gutter-md border-t border-outline-variant/50">
                      <div className="flex items-center justify-between mb-gutter-md">
                        <span className="font-sans text-sm font-medium text-on-surface-variant">Subtotal</span>
                        <span className="font-sans text-sm font-bold text-on-surface tabular-nums">{formatRupiah(subtotal)}</span>
                      </div>
                      <div className="flex items-center justify-between mb-gutter-md">
                        <span className="font-sans text-sm font-medium text-on-surface-variant">Ongkir ({shipping?.label})</span>
                        <span className="font-sans text-sm font-bold text-accent tabular-nums">+{formatRupiah(shippingCost)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-base font-semibold text-on-surface">Total</span>
                        <span className="font-sans text-lg font-extrabold text-accent tabular-nums">{formatRupiah(grandTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleCheckout}
                      disabled={!formData.name || !formData.whatsapp || !formData.address}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-accent text-white font-sans text-base font-semibold hover:bg-[#991B1B] transition-colors active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                      <span>Lanjut ke Pembayaran</span>
                    </button>
                  </div>
                )}

                {step === 'payment' && (
                  <div className="space-y-gutter-md">
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-on-surface mb-gutter-md">Pilih Metode Pembayaran</h3>
                      <div className="space-y-gutter-sm">
                        {PAYMENT_METHODS.map((m) => (
                          <label
                            key={m.id}
                            onClick={() => setPaymentId(m.id)}
                            className={`cursor-pointer flex items-center gap-gutter-sm px-gutter-md py-gutter-md rounded-xl border transition-colors ${paymentId === m.id ? 'bg-accent/10 border-accent text-accent' : 'bg-transparent border-transparent hover:bg-surface-container hover:text-on-surface'}`}
                          >
                            <input type="radio" name="payment" checked={paymentId === m.id} onChange={() => setPaymentId(m.id)} className="hidden" />
                            <div className="flex-1">
                              <span className="font-sans text-sm font-medium text-on-surface">{m.label}</span>
                              <span className="font-sans text-xs text-on-surface-variant">{m.detail}</span>
                            </div>
                            <span className="material-symbols-outlined text-sm">{m.icon}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pt-gutter-md border-t border-outline-variant/50">
                      <div className="flex items-center justify-between mb-gutter-md">
                        <span className="font-sans text-sm font-medium text-on-surface-variant">Total yang Harus Dibayar</span>
                        <span className="font-sans text-lg font-extrabold text-accent tabular-nums">{formatRupiah(grandTotal)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handlePay}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-accent text-white font-sans text-base font-semibold hover:bg-[#991B1B] transition-colors active:scale-[0.98] cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">payment</span>
                      <span>Bayar Sekarang</span>
                    </button>
                  </div>
                )}

                {step === 'success' && (
                  <div className="text-center py-gutter-xl">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-gutter-md">
                      <span className="material-symbols-outlined text-2xl text-green-600 dark:text-green-400" aria-hidden="true">check_circle</span>
                    </div>
                    <h3 className="font-sans text-lg font-bold text-on-surface mb-gutter-sm">Pembayaran Berhasil</h3>
                    <p className="font-sans text-sm text-on-surface-variant mb-gutter-lg">Terima kasih telah berbelanja di Keebvibe.</p>
                    <div className="bg-surface-container-low rounded-lg p-gutter-md border border-outline-variant/40 inline-block">
                      <div className="flex items-center justify-between mb-gutter-sm">
                        <span className="font-sans text-xs font-semibold text-on-surface-variant">Nomor Invoice</span>
                        <span className="font-sans text-sm font-mono text-on-surface">{invoiceId}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-sans text-xs font-semibold text-on-surface-variant">Status</span>
                        <span className="font-sans text-sm font-medium text-accent">Menunggu Verifikasi</span>
                      </div>
                    </div>
                    <div className="mt-gutter-lg">
                      <p className="font-sans text-xs text-on-surface-variant mb-gutter-md">
                        {paymentId === 'qris' ? 'Silakan scan kode QRIS berikut untuk menyelesaikan pembayaran.' : paymentId === 'va' ? 'Silakan transfer ke nomor Virtual Account yang tersedia.' : 'Silakan lakukan pembayaran via E-Wallet Anda.'}
                      </p>
                      <div className="w-32 h-32 border border-outline-variant/40 rounded-lg bg-white dark:bg-[#18181B] flex items-center justify-center mx-auto mb-gutter-md">
                        <span className="material-symbols-outlined text-lg text-on-surface-variant" aria-hidden="true">qr_code</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => { onClose(); onComplete(); }}
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-surface-container text-on-surface border border-outline-variant font-sans text-base font-semibold hover:bg-surface-container-high transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">done</span>
                      <span>Selesai</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
