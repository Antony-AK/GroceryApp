import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BadgePercent, CreditCard, Loader2, MapPin, WalletCards } from "lucide-react";
import { Link } from "react-router-dom";
import CartLineItem from "../components/CartLineItem";
import OrderSuccessModal from "../components/OrderSuccessModal";
import SectionHeader from "../components/SectionHeader";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/orders";

const paymentOptions = ["Cash on Delivery", "Online Payment"];

export default function Checkout() {
  const { cartItems, subtotal, clearCart } = useCart();
  const [form, setForm] = useState({
    customerName: "Priya Sharma",
    phone: "+91 99887 76655",
    address: "42 Green Street, Indiranagar, Bengaluru"
  });
  const [paymentMethod, setPaymentMethod] = useState(paymentOptions[0]);
  const [coupon, setCoupon] = useState("");
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [orderMessage, setOrderMessage] = useState("");
  const [orderPayload, setOrderPayload] = useState(null);
  const autoOpened = useRef(false);

  const totals = useMemo(() => {
    const discount = coupon.trim().toUpperCase() === "FRESH20" ? Math.min(80, Math.round(subtotal * 0.2)) : 0;
    const taxable = Math.max(subtotal - discount, 0);
    const taxes = Math.round(taxable * 0.05);
    const deliveryFee = taxable >= 399 || taxable === 0 ? 0 : 29;
    return {
      discount,
      taxes,
      deliveryFee,
      total: taxable + taxes + deliveryFee
    };
  }, [coupon, subtotal]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const formatOrderTimestamp = (value) => {
    const date = value instanceof Date ? value : new Date(value);
    return date.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit"
    });
  };

  const buildWhatsAppMessage = (order, timestamp) => {
    const lineItems = order.items.map((item) => `* ${item.name} x${item.quantity} = ₹${item.price * item.quantity}`);
    return [
      "Hello Miller Super Market,",
      "",
      "🛒 New Grocery Order",
      "",
      `Customer: ${order.customerName}`,
      `Phone: ${order.phone}`,
      `Address: ${order.address}`,
      "",
      "Items:",
      "",
      ...lineItems,
      "",
      `Total Amount: ₹${order.totalAmount}`,
      `Payment Method: ${order.paymentMethod}`,
      `Order time: ${timestamp}`,
      "",
      "Please confirm the order."
    ].join("\n");
  };

  const buildWhatsAppLink = (message) => {
    const ownerPhone = "919940863948";
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${ownerPhone}?text=${encoded}`;
  };

  const openWhatsApp = (link) => {
    const opened = window.open(link, "_blank", "noopener,noreferrer");
    if (!opened) {
      window.location.href = link;
    }
  };

  useEffect(() => {
    if (!whatsappUrl || !orderId || autoOpened.current) return;
    autoOpened.current = true;
    const timer = window.setTimeout(() => {
      openWhatsApp(whatsappUrl);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [whatsappUrl, orderId]);

  const placeOrder = async () => {
    if (!cartItems.length || loading) return;
    setLoading(true);

    const orderTime = new Date();
    const order = {
      ...form,
      items: cartItems.map(({ id, name, price, quantity, unit, image }) => ({ id, name, price, quantity, unit, image })),
      subtotal,
      discount: totals.discount,
      taxes: totals.taxes,
      deliveryFee: totals.deliveryFee,
      totalAmount: totals.total,
      paymentMethod
    };

    const id = await createOrder(order);
    const message = buildWhatsAppMessage(order, formatOrderTimestamp(orderTime));
    setOrderPayload({ ...order, id, createdAt: orderTime });
    setOrderMessage(message);
    setWhatsappUrl(buildWhatsAppLink(message));
    setOrderId(id);
    clearCart();
    setLoading(false);
  };

  return (
    <div className="px-4 pb-4 pt-5 sm:px-6">
      <header className="mb-6 flex items-center gap-3">
        <Link to="/" className="grid h-11 w-11 place-items-center rounded-2xl bg-white shadow-sm" aria-label="Back to shop">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-600">Checkout</p>
          <h1 className="text-2xl font-extrabold text-ink">Your fresh cart</h1>
        </div>
      </header>

      {cartItems.length ? (
        <div className="grid gap-5 lg:grid-cols-[1fr_22rem]">
          <div className="space-y-6">
            <section>
              <SectionHeader title="Selected items" />
              <AnimatePresence>
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <CartLineItem key={item.id} item={item} />
                  ))}
                </div>
              </AnimatePresence>
            </section>

            <section className="rounded-[2rem] bg-white p-5 shadow-soft">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-50 text-leaf-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-extrabold text-ink">Delivery address</h2>
                  <p className="text-sm text-slate-500">Saved for this demo order</p>
                </div>
              </div>
              <div className="grid gap-3">
                <input name="customerName" value={form.customerName} onChange={handleChange} className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold outline-none ring-1 ring-slate-100 focus:ring-leaf-300" placeholder="Customer name" />
                <input name="phone" value={form.phone} onChange={handleChange} className="rounded-2xl bg-slate-50 px-4 py-3 font-semibold outline-none ring-1 ring-slate-100 focus:ring-leaf-300" placeholder="Phone number" />
                <textarea name="address" value={form.address} onChange={handleChange} rows={3} className="resize-none rounded-2xl bg-slate-50 px-4 py-3 font-semibold outline-none ring-1 ring-slate-100 focus:ring-leaf-300" placeholder="Delivery address" />
              </div>
            </section>

            <section className="rounded-[2rem] bg-white p-5 shadow-soft">
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-50 text-amber-700">
                  <WalletCards className="h-5 w-5" />
                </span>
                <h2 className="font-extrabold text-ink">Payment</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {paymentOptions.map((option) => (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    key={option}
                    onClick={() => setPaymentMethod(option)}
                    className={`flex items-center gap-3 rounded-2xl border p-4 text-left font-extrabold transition ${
                      paymentMethod === option ? "border-leaf-600 bg-leaf-50 text-leaf-700" : "border-slate-100 bg-white text-slate-600"
                    }`}
                  >
                    <CreditCard className="h-5 w-5" />
                    {option}
                  </motion.button>
                ))}
              </div>
            </section>
          </div>

          <aside className="sticky top-4 h-fit rounded-[2rem] bg-white p-5 shadow-soft">
            <div className="mb-4 flex items-center gap-2 rounded-2xl bg-slate-50 p-2 ring-1 ring-slate-100">
              <BadgePercent className="ml-2 h-5 w-5 text-leaf-600" />
              <input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Try FRESH20" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm font-bold outline-none" />
            </div>
            <SummaryLine label="Subtotal" value={subtotal} />
            <SummaryLine label="Discount" value={-totals.discount} highlight />
            <SummaryLine label="Taxes" value={totals.taxes} />
            <SummaryLine label="Delivery" value={totals.deliveryFee} free={totals.deliveryFee === 0} />
            <div className="my-4 h-px bg-slate-100" />
            <div className="flex items-center justify-between text-xl font-extrabold text-ink">
              <span>Total</span>
              <span>₹{totals.total}</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={placeOrder}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-leaf-600 py-4 font-extrabold text-white shadow-lift disabled:cursor-not-allowed disabled:opacity-70"
              disabled={loading}
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              Place Order
            </motion.button>
          </aside>
        </div>
      ) : (
        <div className="rounded-[2rem] bg-white p-8 text-center shadow-soft">
          <h2 className="text-xl font-extrabold text-ink">Your cart is empty</h2>
          <p className="mt-2 text-sm text-slate-500">Add groceries from the shop to start checkout.</p>
          <Link to="/" className="mt-5 inline-flex rounded-2xl bg-leaf-600 px-6 py-3 font-extrabold text-white">
            Browse products
          </Link>
        </div>
      )}
      <OrderSuccessModal
        orderId={orderId}
        orderMessage={orderMessage}
        whatsappUrl={whatsappUrl}
        onClose={() => {
          setOrderId("");
          setWhatsappUrl("");
          setOrderMessage("");
          setOrderPayload(null);
          autoOpened.current = false;
        }}
      />
    </div>
  );
}

function SummaryLine({ label, value, highlight, free }) {
  return (
    <div className="mb-3 flex items-center justify-between text-sm font-bold">
      <span className="text-slate-500">{label}</span>
      <span className={highlight ? "text-leaf-600" : "text-ink"}>{free ? "Free" : `${value < 0 ? "-₹" : "₹"}${Math.abs(value)}`}</span>
    </div>
  );
}
