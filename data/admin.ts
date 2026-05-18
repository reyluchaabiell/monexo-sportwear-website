import { products } from "@/data/products";

export type OrderStatus = "pending" | "confirmed" | "packed" | "shipped" | "cancelled";

export type DemoOrder = {
  id: string;
  customer: string;
  productId: string;
  productName: string;
  category: "men" | "women";
  size: "L" | "XL";
  color: string;
  quantity: number;
  payment: string;
  shipping: string;
  city: string;
  date: string;
  status: OrderStatus;
};

export type ProductPerformance = {
  productId: string;
  sold: number;
  conversionLabel: string;
  momentum: "High" | "Stable" | "Watch";
};

export const statusLabels: Record<OrderStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  packed: "Packed",
  shipped: "Shipped",
  cancelled: "Cancelled"
};

export const demoOrders: DemoOrder[] = [
  {
    id: "MXO-2401",
    customer: "Raka Putra",
    productId: "jmn10",
    productName: "Monexo JMN10 Men Short Sleeve",
    category: "men",
    size: "L",
    color: "Sage Green",
    quantity: 2,
    payment: "QRIS",
    shipping: "J&T",
    city: "Depok",
    date: "2026-05-18",
    status: "pending"
  },
  {
    id: "MXO-2402",
    customer: "Nabila Sari",
    productId: "run13",
    productName: "Monexo Run13 Women Long Sleeve",
    category: "women",
    size: "XL",
    color: "Black",
    quantity: 1,
    payment: "BCA",
    shipping: "SiCepat",
    city: "Bogor",
    date: "2026-05-18",
    status: "confirmed"
  },
  {
    id: "MXO-2403",
    customer: "Dimas Arman",
    productId: "mn17",
    productName: "Monexo MN17 Men Long Sleeve Jersey",
    category: "men",
    size: "XL",
    color: "Grey",
    quantity: 1,
    payment: "COD",
    shipping: "GoSend",
    city: "Jakarta Selatan",
    date: "2026-05-17",
    status: "packed"
  },
  {
    id: "MXO-2404",
    customer: "Alya Fitria",
    productId: "run24",
    productName: "Monexo Run24 Women Sport Hijab Tee",
    category: "women",
    size: "L",
    color: "Navy",
    quantity: 2,
    payment: "Mandiri",
    shipping: "JNE",
    city: "Bekasi",
    date: "2026-05-17",
    status: "shipped"
  },
  {
    id: "MXO-2405",
    customer: "Fajar Nugroho",
    productId: "jmn10",
    productName: "Monexo JMN10 Men Short Sleeve",
    category: "men",
    size: "L",
    color: "Black",
    quantity: 1,
    payment: "BRI",
    shipping: "Anteraja",
    city: "Tangerang",
    date: "2026-05-16",
    status: "shipped"
  },
  {
    id: "MXO-2406",
    customer: "Salsa Kirana",
    productId: "run13",
    productName: "Monexo Run13 Women Long Sleeve",
    category: "women",
    size: "L",
    color: "Sage Green",
    quantity: 1,
    payment: "QRIS",
    shipping: "GrabExpress",
    city: "Depok",
    date: "2026-05-16",
    status: "cancelled"
  },
  {
    id: "MXO-2407",
    customer: "Bagas Pradana",
    productId: "mn17",
    productName: "Monexo MN17 Men Long Sleeve Jersey",
    category: "men",
    size: "XL",
    color: "Black",
    quantity: 2,
    payment: "BNI",
    shipping: "J&T",
    city: "Bandung",
    date: "2026-05-15",
    status: "confirmed"
  },
  {
    id: "MXO-2408",
    customer: "Mira Lestari",
    productId: "run24",
    productName: "Monexo Run24 Women Sport Hijab Tee",
    category: "women",
    size: "XL",
    color: "Grey",
    quantity: 1,
    payment: "BSI",
    shipping: "SiCepat",
    city: "Depok",
    date: "2026-05-15",
    status: "pending"
  }
];

export const productPerformance: ProductPerformance[] = [
  { productId: "run13", sold: 37, conversionLabel: "High interest", momentum: "High" },
  { productId: "jmn10", sold: 32, conversionLabel: "Fast checkout", momentum: "High" },
  { productId: "run24", sold: 24, conversionLabel: "Strong reviews", momentum: "Stable" },
  { productId: "mn17", sold: 21, conversionLabel: "Outdoor buyers", momentum: "Stable" }
];

export const ownerTasks = [
  "Konfirmasi 2 order pending sebelum jam operasional selesai.",
  "Cek stok warna Black dan Sage Green karena paling sering dipilih.",
  "Dorong promo Buy 2 Save More untuk menaikkan jumlah item per order.",
  "Balas pertanyaan size guide dengan link halaman /size-guide agar chat tidak berulang."
];

export function getProductPrice(productId: string) {
  return products.find((product) => product.id === productId)?.price ?? 0;
}
