"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Product } from "@/data/products";
import { formatRupiah } from "@/lib/format";

type ProductDetailClientProps = {
  product: Product;
  relatedProducts: Product[];
};

function createCheckoutHref(productId: string, color: string, size: string, quantity: number) {
  const params = new URLSearchParams({
    product: productId,
    color,
    size,
    qty: String(quantity)
  });

  return `/checkout?${params.toString()}`;
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "");
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [quantity, setQuantity] = useState(1);

  const activeImage = product.gallery[activeImageIndex] ?? {
    src: product.image,
    alt: product.imageAlt
  };

  const subtotal = product.price * quantity;
  const checkoutHref = useMemo(
    () => createCheckoutHref(product.id, selectedColor, selectedSize, quantity),
    [product.id, selectedColor, selectedSize, quantity]
  );

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    setQuantity((current) => Math.min(20, current + 1));
  }

  return (
    <>
      <section className="product-detail" aria-labelledby="product-title">
        <div className="container product-detail__grid">
          <div className="product-gallery" aria-label={`Galeri foto ${product.name}`}>
            <div className="product-gallery__main">
              <span className="badge">{product.badge}</span>
              <Image src={activeImage.src} alt={activeImage.alt} width={760} height={760} priority sizes="(min-width: 900px) 48vw, 100vw" />
            </div>
            <div className="product-gallery__thumbs" role="list" aria-label="Pilih foto produk">
              {product.gallery.map((item, index) => (
                <button
                  className={activeImageIndex === index ? "thumb-button is-active" : "thumb-button"}
                  key={item.src}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`Tampilkan foto ${index + 1} untuk ${product.name}`}
                  aria-pressed={activeImageIndex === index}
                >
                  <Image src={item.src} alt="" width={140} height={140} sizes="96px" />
                </button>
              ))}
            </div>
          </div>

          <div className="product-purchase-panel">
            <p className="eyebrow">{product.category === "men" ? "Men sportwear" : "Women sportwear"}</p>
            <h1 id="product-title">{product.name}</h1>
            <p className="product-rating" aria-label={`Rating ${product.rating} dari 5 berdasarkan ${product.reviewCount} review`}>
              ★★★★★ <span>{product.reviewCount} review</span>
            </p>
            <p className="product-detail-price">{formatRupiah(product.price)}</p>
            <p className="product-detail-lead">{product.description}</p>

            <div className="selector-group" aria-labelledby="color-selector-title">
              <h2 id="color-selector-title">Pilih warna</h2>
              <div className="choice-row" role="list">
                {product.colors.map((color) => (
                  <button
                    className={selectedColor === color ? "choice-button is-active" : "choice-button"}
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    aria-pressed={selectedColor === color}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            <div className="selector-group" aria-labelledby="size-selector-title">
              <div className="selector-group__head">
                <h2 id="size-selector-title">Pilih ukuran</h2>
                <Link href="/size-guide">Lihat size guide</Link>
              </div>
              <div className="choice-row" role="list">
                {product.sizes.map((size) => (
                  <button
                    className={selectedSize === size ? "choice-button is-active" : "choice-button"}
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={selectedSize === size}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="quantity-control" aria-labelledby="quantity-title">
              <h2 id="quantity-title">Jumlah</h2>
              <div className="quantity-control__buttons">
                <button type="button" onClick={decreaseQuantity} aria-label="Kurangi jumlah produk">
                  −
                </button>
                <output aria-live="polite" aria-label="Jumlah produk dipilih">
                  {quantity}
                </output>
                <button type="button" onClick={increaseQuantity} aria-label="Tambah jumlah produk">
                  +
                </button>
              </div>
            </div>

            <dl className="order-facts" aria-label="Ringkasan pilihan produk">
              <div>
                <dt>Stok</dt>
                <dd>{product.stock} tersedia</dd>
              </div>
              <div>
                <dt>Subtotal</dt>
                <dd>{formatRupiah(subtotal)}</dd>
              </div>
              <div>
                <dt>Material</dt>
                <dd>{product.material}</dd>
              </div>
            </dl>

            <div className="purchase-actions">
              <Link className="button button--primary" href={checkoutHref}>
                Checkout via WhatsApp
              </Link>
              <Link className="button button--ghost" href="/products">
                Kembali ke katalog
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section product-info-section" aria-labelledby="product-info-title">
        <div className="container product-info-grid">
          <article className="info-card">
            <p className="eyebrow">Detail produk</p>
            <h2 id="product-info-title">Dibuat untuk gerak harian yang ringan dan aktif.</h2>
            <p>{product.fullName}</p>
            <p>{product.fit}</p>
            <ul className="check-list">
              {product.benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </article>

          <aside className="info-card" id="size-guide-detail" aria-labelledby="size-guide-title">
            <p className="eyebrow">Size guide</p>
            <h2 id="size-guide-title">Panduan ukuran sederhana</h2>
            <div className="size-table" role="table" aria-label="Panduan ukuran L dan XL Monexo">
              <div role="row">
                <strong role="columnheader">Size</strong>
                <strong role="columnheader">Rekomendasi fit</strong>
              </div>
              <div role="row">
                <span role="cell">L</span>
                <span role="cell">Regular fit untuk aktivitas harian.</span>
              </div>
              <div role="row">
                <span role="cell">XL</span>
                <span role="cell">Lebih lega untuk ruang gerak ekstra.</span>
              </div>
            </div>
            <p className="mini-note">Tips: pilih XL jika kamu ingin rasa lebih loose atau tidak suka baju terlalu menempel.</p>
          </aside>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="policy-title">
        <div className="container policy-grid">
          <article>
            <p className="eyebrow">Order info</p>
            <h2 id="policy-title">Checkout tetap sederhana. Admin konfirmasi final lewat WhatsApp.</h2>
          </article>
          <ul className="policy-list">
            <li>Ongkir dikonfirmasi manual sesuai alamat dan kurir.</li>
            <li>Pembayaran tersedia lewat transfer bank, QRIS, dan COD area tertentu.</li>
            <li>Retur atau tukar ukuran wajib menyertakan video unboxing tanpa jeda.</li>
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="related-title">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Related products</p>
              <h2 id="related-title">Produk lain yang bisa kamu cek.</h2>
            </div>
          </div>
          <div className="related-grid" role="list">
            {relatedProducts.map((item) => (
              <Link className="related-card" href={`/products/${item.id}`} key={item.id} role="listitem">
                <Image src={item.image} alt={item.imageAlt} width={180} height={180} sizes="120px" />
                <span>{item.name}</span>
                <strong>{formatRupiah(item.price)}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mobile-sticky-buy" role="region" aria-label="Aksi checkout cepat">
        <span>{formatRupiah(subtotal)}</span>
        <Link className="button button--primary button--small" href={checkoutHref}>
          Order WA
        </Link>
      </div>
    </>
  );
}
