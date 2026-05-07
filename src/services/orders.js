import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase";

const ORDERS_COLLECTION = "orders";

const demoOrders = [
  {
    id: "demo-1001",
    customerName: "Aarav Mehta",
    phone: "+91 98765 43210",
    address: "12 Palm Avenue, Indiranagar",
    items: [
      { id: "banana", name: "Robusta Banana", quantity: 2, price: 42, unit: "6 pcs" },
      { id: "milk", name: "A2 Fresh Milk", quantity: 1, price: 74, unit: "1 L" }
    ],
    subtotal: 158,
    taxes: 8,
    deliveryFee: 19,
    totalAmount: 185,
    paymentMethod: "Cash on Delivery",
    status: "Packing",
    createdAt: { seconds: Math.floor(Date.now() / 1000) - 620 }
  },
  {
    id: "demo-1002",
    customerName: "Nisha Rao",
    phone: "+91 91234 56780",
    address: "8 Lake View Road, Koramangala",
    items: [
      { id: "juice", name: "Cold Pressed Juice", quantity: 3, price: 129, unit: "250 ml" },
      { id: "chips", name: "Sea Salt Chips", quantity: 1, price: 48, unit: "80 g" }
    ],
    subtotal: 435,
    taxes: 22,
    deliveryFee: 0,
    totalAmount: 457,
    paymentMethod: "Online Payment",
    status: "Order Received",
    createdAt: { seconds: Math.floor(Date.now() / 1000) - 240 }
  }
];

let localOrders = [...demoOrders];
const listeners = new Set();

const notifyLocalListeners = () => {
  listeners.forEach((callback) => callback([...localOrders]));
};

export async function createOrder(order) {
  if (isFirebaseConfigured && db) {
    const docRef = await addDoc(collection(db, ORDERS_COLLECTION), {
      ...order,
      status: "Order Received",
      createdAt: serverTimestamp()
    });

    return docRef.id;
  }

  const localOrder = {
    ...order,
    id: `demo-${Date.now()}`,
    status: "Order Received",
    createdAt: { seconds: Math.floor(Date.now() / 1000) }
  };
  localOrders = [localOrder, ...localOrders];
  notifyLocalListeners();
  return localOrder.id;
}

export function listenToOrders(callback) {
  if (isFirebaseConfigured && db) {
    const ordersQuery = query(collection(db, ORDERS_COLLECTION), orderBy("createdAt", "desc"));
    return onSnapshot(ordersQuery, (snapshot) => {
      callback(snapshot.docs.map((orderDoc) => ({ id: orderDoc.id, ...orderDoc.data() })));
    });
  }

  listeners.add(callback);
  callback([...localOrders]);
  return () => listeners.delete(callback);
}

export function listenToOrder(orderId, callback) {
  if (isFirebaseConfigured && db) {
    return onSnapshot(doc(db, ORDERS_COLLECTION, orderId), (snapshot) => {
      callback(snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null);
    });
  }

  const localCallback = () => callback(localOrders.find((order) => order.id === orderId) ?? null);
  listeners.add(localCallback);
  callback(localOrders.find((order) => order.id === orderId) ?? null);
  return () => listeners.delete(localCallback);
}

export async function updateOrderStatus(orderId, status) {
  if (isFirebaseConfigured && db) {
    await updateDoc(doc(db, ORDERS_COLLECTION, orderId), { status });
    return;
  }

  localOrders = localOrders.map((order) => (order.id === orderId ? { ...order, status } : order));
  notifyLocalListeners();
}
