"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="error-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Error boundary</p>
          <h1 id="error-title">Ada bagian yang gagal dimuat.</h1>
          <p>
            UI sedang tersandung kabel kecil. Coba muat ulang bagian ini atau kembali ke katalog Monexo.
          </p>
          <div className="hero__actions">
            <button className="button button--primary" type="button" onClick={reset}>
              Coba lagi
            </button>
            <Link className="button button--ghost" href="/products">
              Buka katalog
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
