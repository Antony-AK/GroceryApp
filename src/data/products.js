export const categories = [
  { name: "Fruits", icon: "Apple", color: "from-rose-100 to-orange-100" },
  { name: "Vegetables", icon: "Carrot", color: "from-emerald-100 to-lime-100" },
  { name: "Dairy", icon: "Milk", color: "from-sky-100 to-cyan-100" },
  { name: "Beverages", icon: "Coffee", color: "from-amber-100 to-yellow-100" },
  { name: "Snacks", icon: "Cookie", color: "from-fuchsia-100 to-pink-100" },
  { name: "Household", icon: "SprayCan", color: "from-violet-100 to-indigo-100" }
];

export const promos = [
  {
    id: "morning",
    title: "Fresh picks in 10 minutes",
    subtitle: "Fruits, milk, bread and daily essentials",
    accent: "bg-leaf-600",
    gradient: "from-leaf-600 via-emerald-500 to-lime-400",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "snacks",
    title: "Weekend snack cart",
    subtitle: "Save 20% on chips, cookies and cold drinks",
    accent: "bg-berry",
    gradient: "from-pink-500 via-berry to-orange-400",
    image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "home",
    title: "Home care flash deals",
    subtitle: "Cleaning staples delivered before you run out",
    accent: "bg-indigo-500",
    gradient: "from-indigo-500 via-sky-500 to-cyan-400",
    image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=900&q=80"
  }
];

export const products = [
  {
    id: "banana",
    name: "Robusta Banana",
    category: "Fruits",
    price: 42,
    unit: "6 pcs",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "apple",
    name: "Kashmir Apple",
    category: "Fruits",
    price: 189,
    unit: "1 kg",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "spinach",
    name: "Baby Spinach",
    category: "Vegetables",
    price: 55,
    unit: "200 g",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "tomato",
    name: "Farm Tomato",
    category: "Vegetables",
    price: 32,
    unit: "500 g",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "milk",
    name: "A2 Fresh Milk",
    category: "Dairy",
    price: 74,
    unit: "1 L",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "paneer",
    name: "Malai Paneer",
    category: "Dairy",
    price: 95,
    unit: "200 g",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "juice",
    name: "Cold Pressed Juice",
    category: "Beverages",
    price: 129,
    unit: "250 ml",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "coffee",
    name: "Iced Coffee",
    category: "Beverages",
    price: 99,
    unit: "220 ml",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "chips",
    name: "Sea Salt Chips",
    category: "Snacks",
    price: 48,
    unit: "80 g",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "cookies",
    name: "Butter Cookies",
    category: "Snacks",
    price: 119,
    unit: "250 g",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "detergent",
    name: "Laundry Liquid",
    category: "Household",
    price: 245,
    unit: "1 L",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "tissues",
    name: "Soft Tissues",
    category: "Household",
    price: 86,
    unit: "100 pulls",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1583947581924-a31f51d36789?auto=format&fit=crop&w=500&q=80"
  }
];

export const orderStatuses = ["Order Received", "Packing", "Out for Delivery", "Delivered"];
