import type { Metadata } from "next";
import Link from "next/link";
import { contactInfo, policyHighlights } from "@/data/content";

export const metadata: Metadata = {
  title: "Privacy & Demo Policy",
  description:
    "Kebijakan privasi demo Monexo: website portfolio tidak menyimpan data pelanggan dan checkout hanya membuat pesan WhatsApp."
};

const privacyPoints = [
  {
    title: "Tidak menyimpan data order",
    text: "Form checkout hanya membuat pesan WhatsApp di perangkat pengguna. Pada fase MVP ini, data tidak dikirim ke database Monexo."
  },
  {
    title: "Tidak ada payment gateway",
    text: "Pembayaran belum diproses oleh website. Admin akan konfirmasi metode pembayaran, ongkir, dan total melalui WhatsApp."
  },
  {
    title: "Data demo untuk portfolio",
    text: "Produk, alamat, review, dashboard, dan order di project ini dibuat sebagai simulasi kebutuhan UMKM sportwear."
  },
  {
    title: "Keamanan input",
    text: "Website tidak memakai HTML injection, tidak menampilkan input sebagai HTML mentah, dan membatasi field form agar tetap aman untuk demo."
  }
];

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="privacy-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Privacy & demo policy</p>
          <h1 id="privacy-title">Data tetap ringan. Order tetap jelas.</h1>
          <p>
            Halaman ini menjelaskan batasan privasi untuk website Monexo. Transparansi kecil ini penting agar portfolio tidak
            terlihat seperti toko sungguhan yang sedang menyamar memakai hoodie UI.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="privacy-points-title">
        <div className="container info-split">
          <article className="info-card">
            <p className="eyebrow">MVP privacy</p>
            <h2 id="privacy-points-title">Apa yang terjadi dengan data form?</h2>
            <p>
              Data yang diketik di form checkout hanya dipakai untuk menyusun teks pesan WhatsApp. Website tidak menyimpan
              nama, nomor, alamat, atau catatan pelanggan pada server.
            </p>
            <Link className="button button--primary" href="/checkout">
              Coba checkout demo
            </Link>
          </article>

          <div className="privacy-card-grid" aria-label="Poin kebijakan privasi demo">
            {privacyPoints.map((point) => (
              <article className="policy-card" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="policy-highlight-title">
        <div className="container policy-card">
          <div>
            <p className="eyebrow">Trust rules</p>
            <h2 id="policy-highlight-title">Aturan order yang ditampilkan ke pelanggan</h2>
          </div>
          <ul className="policy-list">
            {policyHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-policy-title">
        <div className="container cta-split">
          <div>
            <p className="eyebrow">Support</p>
            <h2 id="contact-policy-title">Butuh konfirmasi admin?</h2>
            <p>
              Hubungi Monexo lewat WhatsApp dummy {contactInfo.whatsappDisplay}. Untuk project asli, bagian ini bisa
              dikembangkan menjadi halaman legal, terms, dan policy yang lebih formal.
            </p>
          </div>
          <Link className="button button--primary" href="/contact">
            Buka contact
          </Link>
        </div>
      </section>
    </main>
  );
}
