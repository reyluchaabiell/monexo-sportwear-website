export type Testimonial = {
  id: string;
  name: string;
  date: string;
  variant: string;
  rating: number;
  title: string;
  quote: string;
  tags: string[];
};

export const testimonials: Testimonial[] = [
  {
    id: "viramomrilzain",
    name: "viramomrilzain",
    date: "2024-05-29",
    variant: "Sage green, XL",
    rating: 5,
    title: "Nyaman dan cepat sampai",
    quote:
      "Bagus, ukuran pas, harga murah dengan kualitas yang baik. Pengemasan dan pengiriman cepat.",
    tags: ["Nyaman", "Menyerap keringat", "Worth it"]
  },
  {
    id: "julialarasati17",
    name: "julialarasati17",
    date: "2025-01-10",
    variant: "Navy, L",
    rating: 5,
    title: "Sporty untuk outdoor",
    quote: "Desainnya bagus sporty, nyaman, dan cocok banget buat kegiatan outdoor.",
    tags: ["Sporty", "Outdoor", "Stretch"]
  },
  {
    id: "gyakoe",
    name: "gyakoe",
    date: "2024-08-19",
    variant: "Navy, L",
    rating: 5,
    title: "Ringan dan adem",
    quote: "Bahannya adem, lembut, sesuai ekspektasi. Ringan dan memberikan ruang gerak.",
    tags: ["Adem", "Ringan", "Ruang gerak"]
  },
  {
    id: "dwianggaraeni",
    name: "dwianggaraeni",
    date: "2025-07-28",
    variant: "Abu, L",
    rating: 5,
    title: "Cocok untuk jogging hijabers",
    quote: "Bahannya enak banget dan menyerap keringat. Cocok dipakai jogging untuk hijabers.",
    tags: ["Hijab friendly", "Jogging", "Lembut"]
  },
  {
    id: "dimas_alfana_04",
    name: "dimas_alfana_04",
    date: "2025-01-29",
    variant: "Hitam, L",
    rating: 5,
    title: "Pas untuk jogging dan hiking",
    quote: "Desain bagus, cocok untuk jogging dan hiking. Dengan harga segitu, bahan bagus.",
    tags: ["Hiking", "Jogging", "Harga ramah"]
  },
  {
    id: "madeka1402",
    name: "madeka1402",
    date: "2025-03-08",
    variant: "Navy, XL",
    rating: 5,
    title: "Nyaman, tidak ketat",
    quote:
      "Ukuran sesuai deskripsi. Nyaman dipakai, tidak ketat, kain stretch, menyerap keringat, dan cepat kering.",
    tags: ["Stretch", "Tidak ketat", "Cepat kering"]
  }
];

export type FaqItem = {
  id: string;
  category: "Order" | "Payment" | "Shipping" | "Return" | "Product";
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "order-how",
    category: "Order",
    question: "Bagaimana cara order produk Monexo?",
    answer:
      "Pilih produk, pilih warna dan ukuran, isi form checkout di website, lalu klik Kirim ke WhatsApp. Admin akan konfirmasi stok, ongkir, dan total pembayaran."
  },
  {
    id: "stock-realtime",
    category: "Product",
    question: "Apakah stok di website real-time?",
    answer:
      "Untuk MVP portfolio ini, stok ditampilkan sederhana. Konfirmasi final tetap dilakukan admin lewat WhatsApp agar lebih aman untuk UMKM kecil."
  },
  {
    id: "available-size",
    category: "Product",
    question: "Ukuran apa saja yang tersedia?",
    answer:
      "Produk MVP Monexo memakai ukuran L dan XL. Pilih XL jika ingin fit lebih loose atau tidak suka pakaian olahraga yang terlalu menempel."
  },
  {
    id: "payment-method",
    category: "Payment",
    question: "Metode pembayaran apa saja yang tersedia?",
    answer:
      "Pembayaran tersedia melalui transfer BCA, Mandiri, BNI, BRI, BSI, QRIS, dan COD untuk area tertentu."
  },
  {
    id: "shipping-cost",
    category: "Shipping",
    question: "Apakah ongkir otomatis dihitung website?",
    answer:
      "Belum. Ongkir akan dikonfirmasi admin melalui WhatsApp berdasarkan alamat dan kurir pilihan. Semakin cepat layanan kurir, biasanya biaya makin tinggi."
  },
  {
    id: "courier-options",
    category: "Shipping",
    question: "Kurir apa saja yang bisa dipilih?",
    answer:
      "Pilihan kurir: JNE, J&T, SiCepat, Anteraja, GoSend, dan GrabExpress. Ketersediaan kurir mengikuti alamat tujuan."
  },
  {
    id: "return-policy",
    category: "Return",
    question: "Apakah bisa retur atau tukar ukuran?",
    answer:
      "Bisa, dengan syarat ada video unboxing tanpa jeda. Klaim maksimal 1x24 jam setelah barang diterima, produk belum dicuci, dan belum dipakai olahraga."
  },
  {
    id: "warranty",
    category: "Return",
    question: "Apakah ada garansi jahitan atau bahan?",
    answer:
      "Ada garansi untuk cacat produksi pada jahitan atau bahan. Admin akan mengecek bukti video/foto sebelum memberi solusi."
  }
];

export type SizeGuideRow = {
  size: "L" | "XL";
  chest: string;
  length: string;
  fitNote: string;
  recommendation: string;
};

export const sizeGuideRows: SizeGuideRow[] = [
  {
    size: "L",
    chest: "± 50-52 cm",
    length: "± 68-70 cm",
    fitNote: "Regular sporty fit",
    recommendation: "Cocok untuk badan sedang atau kamu yang ingin fit rapi."
  },
  {
    size: "XL",
    chest: "± 54-56 cm",
    length: "± 72-74 cm",
    fitNote: "Relaxed sporty fit",
    recommendation: "Cocok untuk ruang gerak ekstra atau gaya sedikit oversized."
  }
];

export const contactInfo = {
  whatsappDisplay: "0895-1256-5802",
  whatsappNumber: "6289512565802",
  address: "Jl. Margonda Raya No. 88, Beji, Depok, Jawa Barat 16424",
  email: "hello@monexo-demo.test",
  businessHours: "Senin-Sabtu, 09.00-20.00 WIB",
  disclaimer: "Monexo adalah brand fiktif untuk portfolio website UMKM sportwear."
};

export const policyHighlights = [
  "Order diproses lewat WhatsApp agar admin bisa konfirmasi stok dan ongkir dengan jelas.",
  "Retur atau tukar ukuran wajib memakai video unboxing tanpa jeda.",
  "Pembayaran tersedia melalui transfer bank, QRIS, dan COD area tertentu.",
  "Website tidak menyimpan data pribadi pelanggan ke database pada fase MVP."
];
