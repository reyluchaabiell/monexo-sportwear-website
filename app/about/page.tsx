import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { policyHighlights } from "@/data/content";

export const metadata: Metadata = {
  title: "About Monexo",
  description:
    "Kenali Monexo, brand sportwear lokal fiktif dari Depok untuk portfolio website UMKM baju olahraga."
};

const values = [
  {
    title: "Affordable first",
    text: "Sportwear harus mudah dijangkau, terutama untuk anak muda yang baru mulai aktif bergerak."
  },
  {
    title: "Comfort over noise",
    text: "Desain boleh tajam, tapi pengalaman beli harus tetap bersih, jelas, dan tidak bikin kepala berasap."
  },
  {
    title: "Built to grow",
    text: "Website dimulai dari katalog WhatsApp, tapi struktur data disiapkan untuk naik ke e-commerce."
  }
];

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="about-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">About Monexo</p>
          <h1 id="about-title">Sportwear lokal untuk gerak harian.</h1>
          <p>
            Monexo adalah brand fiktif untuk portfolio website UMKM sportwear. Arahnya sederhana: murah merakyat, tetap stylish, dan mudah dipesan.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className="container story-grid">
          <div className="story-media">
            <Image src="/images/monexo8.webp" alt="Model memakai sportwear Monexo warna hitam." width={720} height={720} priority />
          </div>
          <article className="info-card">
            <p className="eyebrow">Brand story</p>
            <h2 id="story-title">Murah bukan berarti asal tempel.</h2>
            <p>
              Monexo diposisikan sebagai sportwear untuk pria dan wanita usia 15-30 tahun yang ingin olahraga tanpa harus membeli pakaian mahal. Produk awalnya fokus pada baju olahraga pria dan wanita dengan ukuran L dan XL.
            </p>
            <p>
              Dalam project portfolio ini, website dirancang sebagai etalase digital yang membantu user melihat produk, membaca review, cek ukuran, lalu checkout lewat WhatsApp.
            </p>
            <Link className="button button--primary" href="/products">
              Lihat produk
            </Link>
          </article>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="values-title">
        <div className="container">
          <div className="section-header section-header--inverted">
            <div>
              <p className="eyebrow">Brand values</p>
              <h2 id="values-title">Nilai kecil yang menjaga website tetap waras.</h2>
            </div>
          </div>
          <div className="reason-grid">
            {values.map((value, index) => (
              <article className="reason-card" key={value.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="policy-title">
        <div className="container policy-card">
          <div>
            <p className="eyebrow">Transparency</p>
            <h2 id="policy-title">Batas jelas, trust lebih aman.</h2>
          </div>
          <ul className="check-list">
            {policyHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
