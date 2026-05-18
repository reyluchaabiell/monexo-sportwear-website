import type { Metadata } from "next";
import { ProductCatalog } from "@/components/ProductCatalog";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Katalog Produk",
  description:
    "Lihat katalog Monexo Sportwear untuk baju olahraga pria dan wanita dengan checkout cepat via WhatsApp."
};

export default function ProductsPage() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="catalog-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Catalog</p>
          <h1 id="catalog-title">Find Your Sportwear</h1>
          <p>
            Pilih baju olahraga pria atau wanita, cek harga, ukuran, warna, stok, lalu lanjut tanya/order lewat WhatsApp.
          </p>
        </div>
      </section>
      <ProductCatalog products={products} />
    </main>
  );
}
