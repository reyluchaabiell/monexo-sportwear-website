import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/CheckoutForm";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Checkout WhatsApp",
  description:
    "Isi form order Monexo, lihat preview pesan, lalu lanjutkan checkout melalui WhatsApp dengan format yang rapi."
};

export default function CheckoutPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="checkout-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Checkout</p>
          <h1 id="checkout-title">Checkout via WhatsApp</h1>
          <p>
            Pilih produk, warna, ukuran, pembayaran, dan kurir. Setelah submit, WhatsApp akan terbuka dengan pesan order otomatis.
          </p>
        </div>
      </section>
      <Suspense fallback={<p className="container loading-note">Menyiapkan form checkout...</p>}>
        <CheckoutForm products={products} />
      </Suspense>
    </main>
  );
}
