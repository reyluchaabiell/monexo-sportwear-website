import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="not-found-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">404</p>
          <h1 id="not-found-title">Halaman tidak ditemukan.</h1>
          <p>
            Link ini tersesat sedikit. Bukan cedera serius, cukup balik ke katalog atau checkout Monexo.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" href="/products">
              Buka katalog
            </Link>
            <Link className="button button--ghost" href="/">
              Kembali ke home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
