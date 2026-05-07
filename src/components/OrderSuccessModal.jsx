import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function OrderSuccessModal({ orderId, orderMessage, whatsappUrl, onClose }) {
  const openWhatsApp = () => {
    if (!whatsappUrl) return;
    const opened = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <AnimatePresence>
      {orderId && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-5 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.86, y: 24 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.86, y: 24 }}
            className="w-full max-w-md rounded-[2rem] bg-white p-6 text-center shadow-soft"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: [0, -8, 8, 0] }}
              transition={{ delay: 0.1, type: "spring", stiffness: 180 }}
              className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-leaf-50 text-leaf-600"
            >
              <CheckCircle2 className="h-10 w-10" />
            </motion.div>
            <h2 className="mt-5 text-2xl font-extrabold text-ink">Order confirmed</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Your order is saved and WhatsApp is opening to send the shop the details.
            </p>
            <div className="mt-5 rounded-3xl bg-slate-50 px-4 py-4 text-left text-sm space-y-3">
              <div>
                <span className="font-semibold text-slate-500">Order ID</span>
                <p className="truncate font-extrabold text-ink">{orderId}</p>
              </div>
              {orderMessage && (
                <div className="rounded-2xl bg-white p-4 text-slate-700 shadow-sm">
                  <p className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-500">WhatsApp summary</p>
                  <pre className="whitespace-pre-wrap break-words text-[0.92rem] leading-6 text-slate-600">{orderMessage}</pre>
                </div>
              )}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button onClick={onClose} className="rounded-2xl bg-slate-100 py-3 font-extrabold text-slate-700">
                Close
              </button>
              <button onClick={openWhatsApp} className="rounded-2xl bg-leaf-600 py-3 font-extrabold text-white">
                Open WhatsApp
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
