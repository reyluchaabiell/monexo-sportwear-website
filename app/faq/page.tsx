import type { Metadata } from "next";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { faqItems } from "@/data/content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan umum Monexo tentang order, stok, ukuran, pembayaran, pengiriman, retur, dan garansi produk."
};

const categories = ["Order", "Product", "Payment", "Shipping", "Return"] as const;

export default function FaqPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="faq-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">FAQ</p>
          <h1 id="faq-title">Jawaban cepat sebelum chat admin.</h1>
          <p>
            FAQ ini dibuat untuk mengurangi pertanyaan berulang, mempercepat order, dan membuat pengalaman beli lebih tenang.
          </p>
        </div>
      </section>

      <section className="section faq-section" aria-labelledby="faq-list-title">
        <div className="container faq-layout">
          <aside className="faq-aside" aria-labelledby="faq-category-title">
            <p className="eyebrow">Categories</p>
            <h2 id="faq-category-title">Topik bantuan</h2>
            <ul>
              {categories.map((category) => (
                <li key={category}>
                  <a href={`#${category.toLowerCase()}`}>{category}</a>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <h2 className="sr-only" id="faq-list-title">
              Daftar pertanyaan umum
            </h2>
            {categories.map((category) => {
              const items = faqItems.filter((item) => item.category === category);
              return (
                <section className="faq-category" id={category.toLowerCase()} key={category} aria-labelledby={`${category}-title`}>
                  <h3 id={`${category}-title`}>{category}</h3>
                  <FaqList items={items} />
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="faq-cta-title">
        <div className="container cta-split">
          <div>
            <p className="eyebrow">Still confused?</p>
            <h2 id="faq-cta-title">Masih bingung ukuran, stok, atau ongkir?</h2>
            <p>Langsung kirim pesan ke admin. Website akan bantu format chat biar tidak berantakan.</p>
          </div>
          <Link className="button button--light" href="/contact">
            Tanya admin
          </Link>
        </div>
      </section>
    </main>
  );
}
