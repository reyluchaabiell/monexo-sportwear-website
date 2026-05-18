import Link from "next/link";
import { contactInfo } from "@/data/content";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/size-guide", label: "Size Guide" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/admin", label: "Admin Demo" }
];

const socialLinks = [
  {
    href: "https://www.instagram.com/monexo.sportwear",
    label: "Instagram Monexo",
    icon: "instagram"
  },
  {
    href: "https://www.tiktok.com/@monexo.sportwear",
    label: "TikTok Monexo",
    icon: "tiktok"
  },
  {
    href: "https://www.youtube.com/@monexosportwear",
    label: "YouTube Monexo",
    icon: "youtube"
  }
] as const;

type SocialIconName = (typeof socialLinks)[number]["icon"];

function SocialIcon({ name }: { name: SocialIconName }) {
  if (name === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm4.2 3.3A4.7 4.7 0 1 1 7.3 12 4.7 4.7 0 0 1 12 7.3Zm0 2A2.7 2.7 0 1 0 14.7 12 2.7 2.7 0 0 0 12 9.3Zm5-2.8a1.1 1.1 0 1 1-1.1 1.1A1.1 1.1 0 0 1 17 6.5Z" />
      </svg>
    );
  }

  if (name === "tiktok") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
        <path d="M15.2 2c.3 2.4 1.7 4.1 4.2 4.4v3.1a8.1 8.1 0 0 1-4.1-1.2v6.8a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.2a3.1 3.1 0 1 0 1.8 2.8V2h3Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" focusable="false">
      <path d="M21.6 7.2a3 3 0 0 0-2.1-2.1C17.7 4.6 12 4.6 12 4.6s-5.7 0-7.5.5a3 3 0 0 0-2.1 2.1A31.2 31.2 0 0 0 2 12a31.2 31.2 0 0 0 .4 4.8 3 3 0 0 0 2.1 2.1c1.8.5 7.5.5 7.5.5s5.7 0 7.5-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 22 12a31.2 31.2 0 0 0-.4-4.8ZM10 15.4V8.6l6 3.4-6 3.4Z" />
    </svg>
  );
}

export function Footer() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(contactInfo.address)}&output=embed`;

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <section className="footer-section footer-section--brand" aria-labelledby="footer-brand-title">
          <p className="footer-brand" id="footer-brand-title">
            MONEXO
          </p>
          <p>{contactInfo.disclaimer}</p>
          <p className="footer-small">Portfolio demo. Tidak ada transaksi atau penyimpanan data sungguhan.</p>

          <div className="footer-social" aria-label="Social media Monexo">
            {socialLinks.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" aria-label={item.label}>
                <SocialIcon name={item.icon} />
                <span>{item.label.replace(" Monexo", "")}</span>
              </a>
            ))}
          </div>
        </section>

        <nav className="footer-section footer-nav" aria-label="Navigasi footer">
          <p className="footer-title">Explore</p>
          {footerLinks.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <section className="footer-section" aria-labelledby="footer-payment-title">
          <p className="footer-title" id="footer-payment-title">
            Payment
          </p>
          <p>BCA, Mandiri, BNI, BRI, BSI, QRIS, COD area tertentu.</p>
          <p className="footer-title footer-title--spaced">Support</p>
          <p>{contactInfo.businessHours}</p>
          <p>{contactInfo.whatsappDisplay}</p>
        </section>

        <section className="footer-section footer-map" aria-labelledby="footer-location-title">
          <p className="footer-title" id="footer-location-title">
            Lokasi Demo
          </p>
          <p>{contactInfo.address}</p>
          <iframe
            title="Peta lokasi demo Monexo di Depok, Jawa Barat"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>
      </div>
    </footer>
  );
}
