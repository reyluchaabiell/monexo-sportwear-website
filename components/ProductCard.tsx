import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatRupiah } from "@/lib/format";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const checkoutHref = `/checkout?product=${encodeURIComponent(product.id)}`;

  return (
    <article className="product-card" id={product.id} role="listitem" aria-labelledby={`${product.id}-title`}>
      <div className="product-card__media">
        <span className="badge">{product.badge}</span>
        <Image src={product.image} alt={product.imageAlt} width={560} height={560} sizes="(min-width: 900px) 25vw, 100vw" />
      </div>
      <div className="product-card__body">
        <div>
          <p className="product-card__category">{product.category === "men" ? "Men" : "Women"}</p>
          <h3 id={`${product.id}-title`}>{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
        </div>
        <div className="product-meta" aria-label={`Detail singkat ${product.name}`}>
          <span>{product.sizes.join(" / ")}</span>
          <span>Stock {product.stock}</span>
          <span>{product.material}</span>
        </div>
        <div className="color-row" aria-label={`Pilihan warna ${product.name}`}>
          {product.colors.map((color) => (
            <span key={color}>{color}</span>
          ))}
        </div>
        <div className="product-card__footer">
          <p className="price">{formatRupiah(product.price)}</p>
          <div className="product-card__actions" aria-label={`Aksi untuk ${product.name}`}>
            <Link className="button button--small button--ghost" href={`/products/${product.id}`}>
              Detail
            </Link>
            <Link className="button button--small button--primary" href={checkoutHref}>
              Order WA
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
