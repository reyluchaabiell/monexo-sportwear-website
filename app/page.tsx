import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SizeGuideTable } from "@/components/SizeGuideTable";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TrustBar } from "@/components/TrustBar";
import { faqItems, testimonials } from "@/data/content";
import { products } from "@/data/products";

const stats = [
  { value: "Rp28K+", label: "Harga mulai" },
  { value: "L / XL", label: "Ukuran tersedia" },
  { value: "5★", label: "Mayoritas review" }
];

const reasons = [
  {
    title: "Nyaman bergerak",
    text: "Material stretch sport fabric membantu badan tetap leluasa saat jogging, gym, yoga, atau jalan santai."
  },
  {
    title: "Sporty tapi clean",
    text: "Visual tajam merah-hitam, potongan simple, dan mudah dipakai untuk olahraga maupun casual daily wear."
  },
  {
    title: "Order tanpa ribet",
    text: "Pilih produk, klik WhatsApp, lalu admin bantu konfirmasi stok, ongkir, dan pembayaran."
  }
];

const homeFaqs = faqItems.slice(0, 4);

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);
  const featuredTestimonials = testimonials.slice(0, 3);

  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__content">
            <p className="eyebrow">Sportwear lokal untuk gerak harian</p>
            <h1 id="hero-title">Move Easy. Look Sharp.</h1>
            <p className="hero__lead">
              Baju olahraga Monexo dibuat untuk pria dan wanita aktif yang butuh outfit nyaman, stylish, dan tetap ramah kantong.
            </p>
            <div className="hero__actions" aria-label="Aksi utama">
              <Link className="button button--primary" href="/products">
                Lihat Best Seller
              </Link>
              <Link className="button button--ghost" href="/size-guide">
                Cek Size Guide
              </Link>
            </div>
            <dl className="stats" aria-label="Ringkasan keunggulan Monexo">
              {stats.map((item) => (
                <div className="stats__item" key={item.label}>
                  <dt>{item.value}</dt>
                  <dd>{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero__visual" aria-label="Produk unggulan Monexo">
            <div className="hero-card hero-card--main">
              <Image
                src="/images/monexo8.webp"
                alt="Model memakai baju olahraga Monexo warna hitam."
                width={640}
                height={640}
                priority
              />
            </div>
            <div className="hero-card hero-card--floating">
              <Image
                src="/images/monexo4.webp"
                alt="Model memakai kaos olahraga pria Monexo warna sage green."
                width={260}
                height={260}
              />
              <p>Best Seller Men</p>
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeader
            eyebrow="Best seller"
            title="Produk favorit untuk mulai bergerak hari ini."
            text="Empat item awal yang paling cocok untuk website katalog UMKM: ringkas, jelas, dan cepat dipahami pembeli."
            actionHref="/products"
            actionLabel="Lihat semua produk"
          />
          <div className="product-grid" role="list">
            {featuredProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" id="why-monexo" aria-labelledby="why-title">
        <div className="container">
          <SectionHeader
            eyebrow="Why Monexo"
            title="Bukan cuma terlihat sporty. Harus enak dipakai bergerak."
            text="Untuk pembeli UMKM, trust datang dari informasi yang sederhana: nyaman, harga jelas, pilihan ukuran jelas, dan cara order jelas."
            inverted
          />
          <div className="reason-grid">
            {reasons.map((reason, index) => (
              <article className="reason-card" key={reason.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="testimonials-preview-title">
        <div className="container">
          <SectionHeader
            eyebrow="Customer proof"
            title="Review yang langsung menjawab rasa ragu."
            text="Ditampilkan seperlunya: nyaman, adem, stretch, cocok olahraga, dan worth the price. Tidak perlu menumpahkan semua review ke layar."
            actionHref="/testimonials"
            actionLabel="Lihat review"
          />
          <div className="testimonial-grid testimonial-grid--preview">
            {featuredTestimonials.map((testimonial) => (
              <TestimonialCard testimonial={testimonial} key={testimonial.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="size-preview-title">
        <div className="container size-layout">
          <article className="info-card">
            <p className="eyebrow">Size guide</p>
            <h2 id="size-preview-title">L atau XL? Biar tidak tebak-tebakan.</h2>
            <p>
              Size guide membantu pelanggan mengambil keputusan sebelum checkout. Untuk MVP, ukuran dibuat sederhana dan mudah dibaca.
            </p>
            <Link className="button button--primary" href="/size-guide">
              Buka size guide
            </Link>
          </article>
          <SizeGuideTable />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="faq-preview-title">
        <div className="container faq-preview-grid">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-preview-title">Jawaban cepat sebelum chat admin.</h2>
            <p>
              FAQ mengurangi pertanyaan berulang, checkout jadi lebih rapi, admin tidak perlu menjawab hal yang sama seperti NPC toko olahraga.
            </p>
            <Link className="button button--ghost" href="/faq">
              Lihat semua FAQ
            </Link>
          </div>
          <FaqList items={homeFaqs} />
        </div>
      </section>

      <section className="section" aria-labelledby="promo-title">
        <div className="container promo-panel">
          <div>
            <p className="eyebrow">Promo ringan</p>
            <h2 id="promo-title">Beli 2 lebih hemat, gerak mingguan lebih siap.</h2>
            <p>
              Untuk MVP portfolio, promo dibuat realistis: beli 2 item hemat Rp5.000, tanpa membuat brand terlihat banting harga.
            </p>
          </div>
          <Link className="button button--primary" href="/products">
            Pilih paket hemat
          </Link>
        </div>
      </section>
    </main>
  );
}
