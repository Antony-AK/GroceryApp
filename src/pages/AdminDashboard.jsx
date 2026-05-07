import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, Clock3, IndianRupee, PackageCheck, RefreshCcw, Users } from "lucide-react";
import SectionHeader from "../components/SectionHeader";
import StatusPill from "../components/StatusPill";
import { orderStatuses } from "../data/products";
import { isFirebaseConfigured } from "../firebase";
import { listenToOrders, updateOrderStatus } from "../services/orders";

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = listenToOrders((incomingOrders) => {
      setOrders(incomingOrders);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const analytics = useMemo(() => {
    const revenue = orders.reduce((sum, order) => sum + Number(order.totalAmount ?? 0), 0);
    const active = orders.filter((order) => order.status !== "Delivered").length;
    const delivered = orders.filter((order) => order.status === "Delivered").length;
    return [
      { label: "Incoming", value: orders.length, icon: PackageCheck, color: "bg-leaf-50 text-leaf-700" },
      { label: "Active", value: active, icon: Clock3, color: "bg-amber-50 text-amber-700" },
      { label: "Delivered", value: delivered, icon: Users, color: "bg-sky-50 text-sky-700" },
      { label: "Revenue", value: `₹${revenue}`, icon: IndianRupee, color: "bg-violet-50 text-violet-700" }
    ];
  }, [orders]);

  return (
    <div className="px-4 pb-4 pt-5 sm:px-6">
      <header className="mb-6 rounded-[2rem] bg-ink p-5 text-white shadow-soft">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-100">Worker dashboard</p>
            <h1 className="mt-1 text-3xl font-extrabold">Live orders</h1>
            <p className="mt-2 text-sm text-white/70">{isFirebaseConfigured ? "Realtime Firestore sync enabled" : "Demo mode until Firebase env keys are added"}</p>
          </div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
            <BarChart3 className="h-6 w-6" />
          </span>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {analytics.map((item) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-[1.6rem] bg-white p-4 shadow-sm"
          >
            <span className={`grid h-10 w-10 place-items-center rounded-2xl ${item.color}`}>
              <item.icon className="h-5 w-5" />
            </span>
            <p className="mt-4 text-2xl font-extrabold text-ink">{item.value}</p>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{item.label}</p>
          </motion.div>
        ))}
      </section>

      <section className="mt-7">
        <SectionHeader
          eyebrow="Realtime queue"
          title="Orders"
          action={
            <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-slate-500 shadow-sm">
              <RefreshCcw className="h-3.5 w-3.5" />
              Live
            </span>
          }
        />
        {loading ? (
          <div className="rounded-[2rem] bg-white p-8 text-center font-bold text-slate-500 shadow-sm">Loading orders...</div>
        ) : orders.length ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        ) : (
          <div className="rounded-[2rem] bg-white p-8 text-center shadow-sm">
            <p className="font-extrabold text-ink">No orders yet</p>
            <p className="mt-2 text-sm text-slate-500">Placed customer orders will appear here in realtime.</p>
          </div>
        )}
      </section>
    </div>
  );
}

function OrderCard({ order }) {
  return (
    <motion.article layout className="rounded-[2rem] bg-white p-5 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{order.id}</p>
          <h2 className="mt-1 text-lg font-extrabold text-ink">{order.customerName}</h2>
          <p className="text-sm font-semibold text-slate-500">{order.phone}</p>
        </div>
        <StatusPill status={order.status} />
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-500">{order.address}</p>
      <div className="mt-4 rounded-2xl bg-slate-50 p-3">
        {(order.items ?? []).map((item) => (
          <div key={item.id} className="flex justify-between py-1 text-sm font-semibold">
            <span className="text-slate-600">{item.quantity} x {item.name}</span>
            <span className="text-ink">₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <Info label="Payment" value={order.paymentMethod} />
        <Info label="Total" value={`₹${order.totalAmount}`} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {orderStatuses.map((status) => (
          <motion.button
            whileTap={{ scale: 0.96 }}
            key={status}
            onClick={() => updateOrderStatus(order.id, status)}
            className={`rounded-2xl px-3 py-2 text-xs font-extrabold transition ${
              order.status === status ? "bg-leaf-600 text-white shadow-lift" : "bg-slate-50 text-slate-500"
            }`}
          >
            {status}
          </motion.button>
        ))}
      </div>
    </motion.article>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-white p-3 ring-1 ring-slate-100">
      <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</p>
      <p className="mt-1 font-extrabold text-ink">{value}</p>
    </div>
  );
}
