export type ProductCategory = "men" | "women";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Product = {
  id: string;
  name: string;
  fullName: string;
  category: ProductCategory;
  price: number;
  image: string;
  imageAlt: string;
  gallery: ProductImage[];
  sizes: string[];
  colors: string[];
  stock: number;
  badge: string;
  rating: number;
  reviewCount: number;
  material: string;
  fit: string;
  description: string;
  benefits: string[];
  bestFor: string[];
};

export const products: Product[] = [
  {
    id: "run13",
    name: "Monexo Run13 Women Long Sleeve",
    fullName: "Monexo Baju Olahraga Wanita Lengan Panjang Hijab Sport T-Shirt Yoga Oversize Run13",
    category: "women",
    price: 39000,
    image: "/images/monexo8.webp",
    imageAlt: "Model wanita memakai baju olahraga Monexo Run13 warna hitam lengan panjang.",
    gallery: [
      {
        src: "/images/monexo8.webp",
        alt: "Model wanita memakai Monexo Run13 warna hitam tampak depan."
      },
      {
        src: "/images/monexo7.webp",
        alt: "Detail baju olahraga wanita Monexo dengan potongan sporty."
      },
      {
        src: "/images/monexo6.webp",
        alt: "Varian Monexo wanita warna sage green untuk olahraga harian."
      }
    ],
    sizes: ["L", "XL"],
    colors: ["Black", "Navy", "Sage Green"],
    stock: 50,
    badge: "Best Seller",
    rating: 5,
    reviewCount: 148,
    material: "Stretch sport fabric",
    fit: "Relaxed sporty fit, cocok untuk hijabers dan aktivitas harian.",
    description: "Baju olahraga wanita lengan panjang yang ringan, nyaman, dan cocok untuk jogging, yoga, gym, serta aktivitas harian.",
    benefits: ["Hijab friendly", "Nyaman bergerak", "Potongan sporty", "Harga ramah"],
    bestFor: ["Jogging", "Yoga", "Gym ringan", "Daily activewear"]
  },
  {
    id: "jmn10",
    name: "Monexo JMN10 Men Short Sleeve",
    fullName: "Monexo Kaos Running Sport Pria Kaos Olahraga Pria Lengan Pendek JMN10",
    category: "men",
    price: 35000,
    image: "/images/monexo4.webp",
    imageAlt: "Model pria memakai kaos olahraga Monexo JMN10 warna hijau sage lengan pendek.",
    gallery: [
      {
        src: "/images/monexo4.webp",
        alt: "Model pria memakai Monexo JMN10 warna sage green."
      },
      {
        src: "/images/monexo3.webp",
        alt: "Kaos olahraga pria Monexo JMN10 untuk running dan gym."
      },
      {
        src: "/images/monexo5.webp",
        alt: "Detail potongan kaos olahraga pria Monexo lengan pendek."
      }
    ],
    sizes: ["L", "XL"],
    colors: ["Sage Green", "Blue", "Black"],
    stock: 50,
    badge: "Best Seller",
    rating: 5,
    reviewCount: 121,
    material: "Stretch sport fabric",
    fit: "Regular fit, ringan untuk latihan dan mudah dipakai harian.",
    description: "Kaos olahraga pria lengan pendek dengan desain simple untuk running, gym, futsal, hiking, dan aktivitas outdoor.",
    benefits: ["Ringan dipakai", "Cocok running", "Simple sporty", "Mudah dipadukan"],
    bestFor: ["Running", "Gym", "Futsal", "Outdoor"]
  },
  {
    id: "run24",
    name: "Monexo Run24 Women Sport Hijab Tee",
    fullName: "Monexo Baju Olahraga Wanita Lengan Panjang Running Gym Yoga Hijab Sport Run24",
    category: "women",
    price: 42000,
    image: "/images/monexo6.webp",
    imageAlt: "Model wanita memakai baju olahraga Monexo Run24 warna sage green lengan panjang.",
    gallery: [
      {
        src: "/images/monexo6.webp",
        alt: "Model wanita memakai Monexo Run24 warna sage green."
      },
      {
        src: "/images/monexo8.webp",
        alt: "Varian Monexo wanita warna hitam untuk sport hijab."
      },
      {
        src: "/images/monexo7.webp",
        alt: "Detail baju olahraga wanita Monexo Run24 lengan panjang."
      }
    ],
    sizes: ["L", "XL"],
    colors: ["Black", "Grey", "Navy", "Sage Green"],
    stock: 50,
    badge: "Best Seller",
    rating: 5,
    reviewCount: 97,
    material: "Stretch sport fabric",
    fit: "Relaxed fit, tidak terlalu ketat dan memberi ruang gerak.",
    description: "Sport tee wanita lengan panjang dengan potongan nyaman untuk olahraga, jalan santai, dan kegiatan aktif harian.",
    benefits: ["Tidak terlalu ketat", "Ruang gerak baik", "Look clean", "Outdoor ready"],
    bestFor: ["Running", "Yoga", "Walking", "Casual sportwear"]
  },
  {
    id: "mn17",
    name: "Monexo MN17 Men Long Sleeve Jersey",
    fullName: "Monexo Premium Jersey Kaos Olahraga Lengan Panjang Running Gym Fitness Quick Dry Fit T-Shirt MN17",
    category: "men",
    price: 45000,
    image: "/images/monexo2.webp",
    imageAlt: "Model pria memakai jersey olahraga Monexo MN17 warna hitam lengan panjang.",
    gallery: [
      {
        src: "/images/monexo2.webp",
        alt: "Model pria memakai Monexo MN17 warna hitam lengan panjang."
      },
      {
        src: "/images/monexo1.webp",
        alt: "Monexo MN17 dipakai untuk aktivitas outdoor dan latihan."
      },
      {
        src: "/images/monexo3.webp",
        alt: "Detail jersey olahraga pria Monexo lengan panjang."
      }
    ],
    sizes: ["L", "XL"],
    colors: ["Black", "Grey", "Tosca"],
    stock: 50,
    badge: "Best Seller",
    rating: 5,
    reviewCount: 86,
    material: "Stretch sport fabric",
    fit: "Regular long sleeve fit, cocok untuk outdoor dan latihan ringan.",
    description: "Kaos olahraga pria lengan panjang dengan tampilan sporty premium untuk running, gym, hiking, dan latihan harian.",
    benefits: ["Lengan panjang", "Sporty premium", "Cocok outdoor", "Nyaman latihan"],
    bestFor: ["Hiking", "Running", "Gym", "Daily training"]
  }
];

export const categories = [
  { label: "All", value: "all" },
  { label: "Men", value: "men" },
  { label: "Women", value: "women" }
] as const;

export const paymentMethods = ["BCA", "Mandiri", "BNI", "BRI", "BSI", "QRIS", "COD"] as const;

export const shippingMethods = ["JNE", "J&T", "SiCepat", "Anteraja", "GoSend", "GrabExpress"] as const;

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}
