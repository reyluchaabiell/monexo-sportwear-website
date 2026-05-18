import { sizeGuideRows } from "@/data/content";

export function SizeGuideTable() {
  return (
    <div className="responsive-table" role="region" aria-label="Tabel panduan ukuran Monexo" tabIndex={0}>
      <table>
        <caption>Panduan ukuran baju olahraga Monexo untuk MVP L dan XL</caption>
        <thead>
          <tr>
            <th scope="col">Size</th>
            <th scope="col">Lebar dada</th>
            <th scope="col">Panjang baju</th>
            <th scope="col">Fit</th>
            <th scope="col">Rekomendasi</th>
          </tr>
        </thead>
        <tbody>
          {sizeGuideRows.map((row) => (
            <tr key={row.size}>
              <th scope="row">{row.size}</th>
              <td>{row.chest}</td>
              <td>{row.length}</td>
              <td>{row.fitNote}</td>
              <td>{row.recommendation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
