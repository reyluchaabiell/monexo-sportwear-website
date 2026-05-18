import type { Metadata } from "next";
import Link from "next/link";
import { SizeGuideTable } from "@/components/SizeGuideTable";

export const metadata: Metadata = {
  title: "Size Guide",
  description:
    "Panduan ukuran Monexo untuk membantu pelanggan memilih size L atau XL sebelum checkout via WhatsApp."
};

const measureSteps = [
  "Ambil baju olahraga yang paling nyaman dipakai.",
  "Ukur lebar dada dari kiri ke kanan saat baju diletakkan rata.",
  "Ukur panjang baju dari bahu atas sampai ujung bawah.",
  "Bandingkan hasilnya dengan tabel Monexo, lalu pilih fit yang kamu suka."
];

export default function SizeGuidePage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="size-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Size guide</p>
          <h1 id="size-title">Pilih ukuran tanpa drama kecil di depan cermin.</h1>
          <p>
            Untuk MVP Monexo, ukuran fokus pada L dan XL. Pilih berdasarkan rasa fit yang kamu mau: rapi atau lebih loose.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="size-table-title">
        <div className="container size-layout">
          <article className="info-card">
            <p className="eyebrow">Measurement</p>
            <h2 id="size-table-title">Tabel ukuran</h2>
            <p>
              Angka berikut adalah estimasi untuk project portfolio. Pada toko asli, owner perlu mengukur produk fisik agar data benar-benar akurat.
            </p>
            <SizeGuideTable />
          </article>

          <aside className="info-card">
            <p className="eyebrow">Fit tips</p>
            <h2>Cara pilih cepat</h2>
            <ul className="check-list">
              <li>Pilih L jika ingin tampilan lebih rapi dan regular.</li>
              <li>Pilih XL jika ingin ruang gerak lebih lega.</li>
              <li>Untuk hijabers atau olahraga santai, fit relaxed biasanya lebih nyaman.</li>
              <li>Jika ragu, chat admin dan kirim tinggi/berat badan sebagai referensi.</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="measure-title">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">How to measure</p>
              <h2 id="measure-title">Ukur baju, bukan tebak nasib.</h2>
            </div>
          </div>
          <ol className="step-grid">
            {measureSteps.map((step, index) => (
              <li key={step}>
                <span aria-hidden="true">0{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="size-cta-title">
        <div className="container promo-panel">
          <div>
            <p className="eyebrow">Need help?</p>
            <h2 id="size-cta-title">Masih ragu antara L dan XL?</h2>
            <p>Kirim pertanyaan lewat WhatsApp. Admin bisa bantu cek berdasarkan tinggi, berat, dan preferensi fit.</p>
          </div>
          <Link className="button button--primary" href="/contact">
            Tanya ukuran
          </Link>
        </div>
      </section>
    </main>
  );
}
