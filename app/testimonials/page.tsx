import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialCard } from "@/components/TestimonialCard";
import { testimonials } from "@/data/content";

export const metadata: Metadata = {
  title: "Testimoni Pelanggan",
  description:
    "Baca testimoni pelanggan Monexo tentang kenyamanan, bahan, ukuran, dan pengalaman order sportwear via WhatsApp."
};

export default function TestimonialsPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="testimonials-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Customer proof</p>
          <h1 id="testimonials-title">Review yang bikin ragu-ragu jadi minggir.</h1>
          <p>
            Monexo menampilkan review ringkas yang paling membantu pembeli: nyaman, adem, stretch, cocok olahraga, dan worth the price.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="rating-summary-title">
        <div className="container proof-grid">
          <article className="proof-panel proof-panel--dark">
            <p className="eyebrow">Rating summary</p>
            <h2 id="rating-summary-title">Mayoritas 5 bintang</h2>
            <p>
              Untuk UMKM sportwear, review bukan hiasan. Review adalah bukti kecil bahwa produk benar-benar dipakai manusia, bukan cuma dipajang di etalase digital.
            </p>
          </article>
          <div className="proof-metrics" aria-label="Ringkasan testimoni Monexo">
            <article>
              <strong>6</strong>
              <span>Review ditampilkan</span>
            </article>
            <article>
              <strong>5★</strong>
              <span>Mayoritas rating</span>
            </article>
            <article>
              <strong>4</strong>
              <span>Topik utama: nyaman, adem, stretch, worth it</span>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="review-list-title">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Selected reviews</p>
              <h2 id="review-list-title">Suara pelanggan yang paling relevan.</h2>
            </div>
            <Link className="button button--ghost" href="/products">
              Lihat produk
            </Link>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard testimonial={testimonial} key={testimonial.id} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
