const trustItems = ["Harga mulai Rp28.000", "Ukuran L dan XL", "QRIS & COD", "Retur dengan video unboxing"];

export function TrustBar() {
  return (
    <section className="trust-bar" aria-label="Keunggulan transaksi Monexo">
      <div className="container trust-bar__list">
        {trustItems.map((item) => (
          <p key={item}>{item}</p>
        ))}
      </div>
    </section>
  );
}
