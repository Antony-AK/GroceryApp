const styles = {
  "Order Received": "bg-amber-50 text-amber-700 ring-amber-100",
  Packing: "bg-sky-50 text-sky-700 ring-sky-100",
  "Out for Delivery": "bg-violet-50 text-violet-700 ring-violet-100",
  Delivered: "bg-leaf-50 text-leaf-700 ring-leaf-100"
};

export default function StatusPill({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-extrabold ring-1 ${styles[status] ?? styles["Order Received"]}`}>
      {status}
    </span>
  );
}
