export default function Loading() {
  return (
    <main id="main-content" aria-busy="true">
      <section className="section" aria-label="Memuat halaman">
        <div className="container loading-shell">
          <div className="loading-block loading-block--wide" />
          <div className="loading-block" />
          <div className="loading-grid">
            <div className="loading-block" />
            <div className="loading-block" />
            <div className="loading-block" />
          </div>
          <p className="loading-note">Memuat konten Monexo...</p>
        </div>
      </section>
    </main>
  );
}
