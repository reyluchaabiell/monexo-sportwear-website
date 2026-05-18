import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getProductById, products } from "@/data/products";
import { formatRupiah } from "@/lib/format";

type ProductDetailPageProps = {
  params: {
    id: string;
  };
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export function generateMetadata({ params }: ProductDetailPageProps): Metadata {
  const product = getProductById(params.id);

  if (!product) {
    return {
      title: "Produk Tidak Ditemukan"
    };
  }

  return {
    title: `${product.name} - ${formatRupiah(product.price)}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [product.image]
    }
  };
}

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = getProductById(params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main id="main-content">
      <nav className="breadcrumb container" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/products">Products</Link>
          </li>
          <li aria-current="page">{product.name}</li>
        </ol>
      </nav>
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </main>
  );
}
