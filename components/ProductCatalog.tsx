"use client";

import { useMemo, useState } from "react";
import type { Product, ProductCategory } from "@/data/products";
import { categories } from "@/data/products";
import { ProductCard } from "./ProductCard";

type FilterValue = ProductCategory | "all";

type ProductCatalogProps = {
  products: Product[];
};

export function ProductCatalog({ products }: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === "all" || product.category === activeCategory;
      const searchTarget = `${product.name} ${product.fullName} ${product.category} ${product.colors.join(" ")}`.toLowerCase();
      const matchesSearch = normalizedQuery.length === 0 || searchTarget.includes(normalizedQuery);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, normalizedQuery, products]);

  return (
    <section className="section catalog-section" aria-labelledby="product-list-title">
      <div className="container">
        <div className="catalog-toolbar" aria-label="Filter katalog produk">
          <div className="search-field">
            <label htmlFor="product-search">Cari produk</label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari nama, warna, atau kategori..."
              autoComplete="off"
            />
          </div>

          <div className="filter-group" aria-label="Filter kategori produk">
            {categories.map((category) => (
              <button
                className={activeCategory === category.value ? "filter-button is-active" : "filter-button"}
                type="button"
                key={category.value}
                onClick={() => setActiveCategory(category.value)}
                aria-pressed={activeCategory === category.value}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="catalog-result-row">
          <h2 id="product-list-title">Best Seller Products</h2>
          <p role="status" aria-live="polite">
            {filteredProducts.length} produk ditemukan
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="product-grid" role="list">
            {filteredProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        ) : (
          <div className="empty-state" role="status">
            <h2>Produk belum ditemukan.</h2>
            <p>Coba pakai kata kunci lain seperti “men”, “women”, “black”, atau “sage”.</p>
          </div>
        )}

        <aside className="size-note" id="size-note" aria-labelledby="size-note-title">
          <div>
            <p className="eyebrow">Size note</p>
            <h2 id="size-note-title">Bingung ukuran? Mulai dari L atau XL.</h2>
          </div>
          <div>
            <p>
              Cek panduan ukuran sebelum order agar pilihan fit lebih aman dan tidak perlu perang ukuran di chat.
            </p>
            <a className="button button--small button--ghost" href="/size-guide">
              Buka size guide
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
