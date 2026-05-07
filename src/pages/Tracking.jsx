import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, MapPin, PackageOpen, Search, Truck } from "lucide-react";
import ProgressTracker from "../components/ProgressTracker";
import StatusPill from "../components/StatusPill";
import { listenToOrder, listenToOrders } from "../services/orders";

export default function Tracking() {
  const { orderId } = useParams();
  const [lookupId, setLookupId] = useState(orderId ?? "");
  const [order, setOrder] = useState(null);
  const [latestOrder, setLatestOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderId));

  useEffect(() => {
    if (!orderId) {
      const unsubscribe = listenToOrders((orders) => {
        setLatestOrder(orders[0] ?? null);
      });
      return unsubscribe;
    }
  }, [orderId]);

  useEffect(() => {
    if (!orderId) {
      setOrder(latestOrder);
      return undefined;
    }

    setLoading(true);
    const unsubscribe = listenToOrder(orderId, (incomingOrder) => {
      setOrder(incomingOrder);
      setLoading(false);
    });
    return unsubscribe;
  }, [latestOrder, orderId]);

  const eta = useMemo(() => {
    if (!order) return "18-24 min";
    if (order.status === "Delivered") return "Delivered";
    if (order.status === "Out for Delivery") return "4-8 min";
    if (order.status === "Packing") return "10-15 min";
    return "18-24 min";
  }, [order]);

  const trackingTarget = lookupId.trim();

  return (
    <div className="px-4 pb-4 pt-5 sm:px-6">
      <header className="mb-6 overflow-hidden rounded-[2rem] bg-gradient-to-br from-leaf-600 via-emerald-500 to-mango p-5 text-white shadow-soft">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">Live tracking</p>
        <h1 className="mt-1 text-3xl font-extrabold">Fresh groceries on the move</h1>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-white/16 p-3 backdrop-blur">
            <Clock className="h-5 w-5" />
            <p className="mt-2 text-2xl font-extrabold">{eta}</p>
            <p className="text-xs font-semibold text-white/75">Estimated arrival</p>
          </div>
          <div className="rounded-2xl bg-white/16 p-3 backdrop-blur">
            <Truck className="h-5 w-5" />
            <p className="mt-2 text-2xl font-extrabold">{order?.status ?? "Waiting"}</p>
            <p className="text-xs font-semibold text-white/75">Current stage</p>
          </div>
        </div>
      </header>

      {!orderId && (
        <div className="mb-5 flex gap-2 rounded-3xl bg-white p-2 shadow-sm">
          <input
            value={lookupId}
            onChange={(event) => setLookupId(event.target.value)}
            placeholder="Paste order ID"
            className="min-w-0 flex-1 bg-transparent px-3 text-sm font-bold outline-none"
          />
          <Link
            to={trackingTarget ? `/tracking/${trackingTarget}` : "/tracking"}
            className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-600 text-white"
            aria-label="Track order"
          >
            <Search className="h-5 w-5" />
          </Link>
        </div>
      )}

      {loading ? (
        <div className="rounded-[2rem] bg-white p-8 text-center font-bold text-slate-500 shadow-soft">Loading tracking...</div>
      ) : order ? (
        <div className="space-y-5">
          <ProgressTracker status={order.status} />
          <section className="rounded-[2rem] bg-white p-5 shadow-soft">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">Order summary</p>
                <h2 className="mt-1 text-xl font-extrabold text-ink">{order.customerName}</h2>
              </div>
              <StatusPill status={order.status} />
            </div>
            <div className="mt-4 flex gap-3 rounded-2xl bg-slate-50 p-3 text-sm text-slate-600">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-leaf-600" />
              <span>{order.address}</span>
            </div>
            <div className="mt-4 space-y-2">
              {(order.items ?? []).map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-2xl bg-white p-3 ring-1 ring-slate-100">
                  <div className="flex items-center gap-3">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="h-12 w-12 rounded-2xl object-cover" />
                    ) : (
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-leaf-50 text-leaf-700">
                        <PackageOpen className="h-5 w-5" />
                      </span>
                    )}
                    <div>
                      <p className="font-extrabold text-ink">{item.name}</p>
                      <p className="text-xs font-semibold text-slate-400">{item.quantity} x {item.unit}</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-ink">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-ink px-4 py-3 text-white">
              <span className="font-bold">Total paid</span>
              <span className="text-xl font-extrabold">₹{order.totalAmount}</span>
            </div>
          </section>
        </div>
      ) : (
        <div className="rounded-[2rem] bg-white p-8 text-center shadow-soft">
          <h2 className="text-xl font-extrabold text-ink">No order selected</h2>
          <p className="mt-2 text-sm text-slate-500">Place an order or paste an order ID to watch realtime status updates.</p>
          <Link to="/" className="mt-5 inline-flex rounded-2xl bg-leaf-600 px-6 py-3 font-extrabold text-white">
            Start shopping
          </Link>
        </div>
      )}
    </div>
  );
}
