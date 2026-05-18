import type { Metadata } from "next";
import Link from "next/link";
import { ContactWhatsAppForm } from "@/components/ContactWhatsAppForm";
import { contactInfo } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hubungi Monexo via WhatsApp untuk tanya stok, ukuran, pengiriman, pembayaran, retur, dan kerja sama."
};

const supportCards = [
  { title: "WhatsApp", text: contactInfo.whatsappDisplay, href: `https://wa.me/${contactInfo.whatsappNumber}` },
  { title: "Alamat toko fiktif", text: contactInfo.address, href: "#location-note" },
  { title: "Jam operasional", text: contactInfo.businessHours, href: "#business-hours" }
];

export default function ContactPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Contact</p>
          <h1 id="contact-title">Butuh bantuan? Chat admin, jangan perang batin.</h1>
          <p>
            Tanya stok, ukuran, ongkir, pembayaran, atau retur. Untuk MVP, semua komunikasi diarahkan ke WhatsApp agar realistis untuk UMKM kecil.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-info-title">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Support channels</p>
              <h2 id="contact-info-title">Kontak dan info toko</h2>
            </div>
          </div>
          <div className="contact-card-grid">
            {supportCards.map((card) => (
              <article className="contact-card" key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                {card.href.startsWith("https") ? (
                  <a className="button button--small button--ghost" href={card.href} target="_blank" rel="noopener noreferrer">
                    Buka WhatsApp
                  </a>
                ) : (
                  <a className="button button--small button--ghost" href={card.href}>
                    Lihat detail
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactWhatsAppForm />

      <section className="section section--surface" id="location-note" aria-labelledby="location-title">
        <div className="container info-split">
          <article className="info-card">
            <p className="eyebrow">Location</p>
            <h2 id="location-title">Depok, Jawa Barat</h2>
            <p>{contactInfo.address}</p>
            <p className="mini-note">Alamat ini fiktif untuk kebutuhan portfolio, bukan lokasi bisnis asli.</p>
          </article>
          <article className="info-card" id="business-hours">
            <p className="eyebrow">Payment & shipping</p>
            <h2>Pembayaran dan pengiriman</h2>
            <p>BCA, Mandiri, BNI, BRI, BSI, QRIS, dan COD area tertentu.</p>
            <p>Kurir: JNE, J&T, SiCepat, Anteraja, GoSend, dan GrabExpress.</p>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-cta-title">
        <div className="container promo-panel">
          <div>
            <p className="eyebrow">Ready to order?</p>
            <h2 id="contact-cta-title">Sudah tahu produk yang mau dibeli?</h2>
            <p>Langsung ke katalog, pilih produk, lalu checkout via WhatsApp dengan format order otomatis.</p>
          </div>
          <Link className="button button--primary" href="/products">
            Buka katalog
          </Link>
        </div>
      </section>
    </main>
  );
}
