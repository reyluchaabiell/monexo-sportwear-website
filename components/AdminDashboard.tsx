"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { demoOrders, ownerTasks, productPerformance, statusLabels, type DemoOrder, type OrderStatus } from "@/data/admin";
import { products } from "@/data/products";
import { formatRupiah } from "@/lib/format";

const statusOptions = ["all", "pending", "confirmed", "packed", "shipped", "cancelled"] as const;
type StatusFilter = (typeof statusOptions)[number];

function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

function statusTone(status: OrderStatus) {
  return `status-pill status-pill--${status}`;
}

function getOrderAmount(order: DemoOrder) {
  return getProduct(order.productId)?.price ? Number(getProduct(order.productId)?.price) * order.quantity : 0;
}

export function AdminDashboard() {
  const [orders, setOrders] = useState(demoOrders);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [announcement, setAnnouncement] = useState("Dashboard demo siap digunakan.");

  const totalProducts = products.length;
  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const totalRevenue = orders
    .filter((order) => order.status !== "cancelled")
    .reduce((sum, order) => sum + getOrderAmount(order), 0);
  const pendingOrders = orders.filter((order) => order.status === "pending").length;

  const statusSummary = useMemo(() => {
    return orders.reduce<Record<OrderStatus, number>>(
      (summary, order) => {
        summary[order.status] += 1;
        return summary;
      },
      { pending: 0, confirmed: 0, packed: 0, shipped: 0, cancelled: 0 }
    );
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return orders.filter((order) => {
      const statusMatch = statusFilter === "all" || order.status === statusFilter;
      const queryMatch =
        normalizedQuery.length === 0 ||
        [order.id, order.customer, order.productName, order.city, order.color, order.payment, order.shipping]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      return statusMatch && queryMatch;
    });
  }, [orders, query, statusFilter]);

  function handleStatusChange(orderId: string, nextStatus: OrderStatus) {
    setOrders((currentOrders) =>
      currentOrders.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order))
    );
    setAnnouncement(`Status order ${orderId} diubah menjadi ${statusLabels[nextStatus]}.`);
  }

  function resetFilters() {
    setStatusFilter("all");
    setQuery("");
    setAnnouncement("Filter order dikembalikan ke semua data.");
  }

  return (
    <div className="admin-dashboard">
      <section className="admin-summary" aria-labelledby="dashboard-summary-title">
        <div className="container">
          <div className="admin-summary__head">
            <div>
              <p className="eyebrow">Owner snapshot</p>
              <h2 id="dashboard-summary-title">Ringkasan bisnis hari ini</h2>
              <p>
                Dashboard demo ini membantu owner UMKM melihat stok, best seller, order masuk, dan status pengiriman tanpa
                membuka spreadsheet yang bentuknya seperti ular tangga finansial.
              </p>
            </div>
            <Link className="button button--ghost" href="/products">
              Lihat katalog
            </Link>
          </div>

          <dl className="metric-grid" aria-label="Ringkasan metrik Monexo">
            <div className="metric-card metric-card--accent">
              <dt>Total produk</dt>
              <dd>{totalProducts}</dd>
              <p>Best seller aktif di katalog.</p>
            </div>
            <div className="metric-card">
              <dt>Total stok</dt>
              <dd>{totalStock}</dd>
              <p>Stok dummy dari semua produk.</p>
            </div>
            <div className="metric-card">
              <dt>Order pending</dt>
              <dd>{pendingOrders}</dd>
              <p>Butuh konfirmasi admin.</p>
            </div>
            <div className="metric-card">
              <dt>Revenue simulasi</dt>
              <dd>{formatRupiah(totalRevenue)}</dd>
              <p>Order cancelled tidak dihitung.</p>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="ops-title">
        <div className="container admin-layout">
          <div className="admin-main-column">
            <div className="section-header">
              <div>
                <p className="eyebrow">Product intelligence</p>
                <h2 id="ops-title">Best seller & stok</h2>
              </div>
              <p>Gunakan kartu ini untuk cepat tahu produk mana yang bergerak paling kencang.</p>
            </div>

            <div className="inventory-grid" aria-label="Daftar performa produk">
              {productPerformance.map((item) => {
                const product = getProduct(item.productId);
                if (!product) return null;

                const stockRate = Math.round((product.stock / (product.stock + item.sold)) * 100);

                return (
                  <article className="inventory-card" key={item.productId}>
                    <div className="inventory-card__topline">
                      <span className="admin-badge">{item.momentum}</span>
                      <span>{product.category === "men" ? "Men" : "Women"}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <p>{item.conversionLabel}</p>
                    <dl className="inventory-card__meta">
                      <div>
                        <dt>Terjual</dt>
                        <dd>{item.sold}</dd>
                      </div>
                      <div>
                        <dt>Stok</dt>
                        <dd>{product.stock}</dd>
                      </div>
                      <div>
                        <dt>Harga</dt>
                        <dd>{formatRupiah(product.price)}</dd>
                      </div>
                    </dl>
                    <div
                      className="stock-meter"
                      role="progressbar"
                      aria-label={`Rasio stok tersedia untuk ${product.name}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={stockRate}
                    >
                      <span style={{ width: `${stockRate}%` }} />
                    </div>
                    <p className="stock-meter__label">Stok tersisa {stockRate}% dari total simulasi.</p>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="owner-panel" aria-labelledby="owner-action-title">
            <p className="eyebrow">Action list</p>
            <h2 id="owner-action-title">Prioritas owner</h2>
            <ul>
              {ownerTasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
            <Link className="button button--primary" href="/checkout">
              Simulasi checkout
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="order-title">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Order operations</p>
              <h2 id="order-title">Simulasi order masuk</h2>
            </div>
            <p>Filter, cari, dan ubah status order secara dummy. Tidak ada data yang disimpan ke database.</p>
          </div>

          <div className="status-grid" aria-label="Ringkasan status order">
            {(Object.keys(statusSummary) as OrderStatus[]).map((status) => (
              <article className="status-card" key={status}>
                <span className={statusTone(status)}>{statusLabels[status]}</span>
                <strong>{statusSummary[status]}</strong>
                <p>Order</p>
              </article>
            ))}
          </div>

          <form className="admin-toolbar" role="search" aria-label="Cari dan filter order" onSubmit={(event) => event.preventDefault()}>
            <div className="search-field">
              <label htmlFor="order-search">Cari order</label>
              <input
                id="order-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                autoComplete="off"
                placeholder="Cari ID, nama, produk, kota..."
              />
            </div>

            <fieldset className="filter-fieldset">
              <legend>Filter status</legend>
              <div className="filter-group">
                {statusOptions.map((status) => (
                  <button
                    className={`filter-button ${statusFilter === status ? "is-active" : ""}`}
                    type="button"
                    aria-pressed={statusFilter === status}
                    key={status}
                    onClick={() => {
                      setStatusFilter(status);
                      setAnnouncement(
                        status === "all" ? "Menampilkan semua order." : `Filter status ${statusLabels[status]} aktif.`
                      );
                    }}
                  >
                    {status === "all" ? "All" : statusLabels[status]}
                  </button>
                ))}
              </div>
            </fieldset>

            <button className="button button--ghost" type="button" onClick={resetFilters}>
              Reset filter
            </button>
          </form>

          <p className="admin-live" role="status" aria-live="polite">
            {announcement} Menampilkan {filteredOrders.length} order.
          </p>

          <div className="responsive-table admin-table" tabIndex={0} role="region" aria-labelledby="order-table-caption">
            <table>
              <caption id="order-table-caption">Tabel simulasi order Monexo untuk dashboard owner UMKM.</caption>
              <thead>
                <tr>
                  <th scope="col">Order</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Produk</th>
                  <th scope="col">Varian</th>
                  <th scope="col">Pembayaran</th>
                  <th scope="col">Kirim</th>
                  <th scope="col">Total</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <th scope="row">
                        {order.id}
                        <span>{order.date}</span>
                      </th>
                      <td>
                        {order.customer}
                        <span>{order.city}</span>
                      </td>
                      <td>{order.productName}</td>
                      <td>
                        {order.color}, {order.size}, x{order.quantity}
                      </td>
                      <td>{order.payment}</td>
                      <td>{order.shipping}</td>
                      <td>{formatRupiah(getOrderAmount(order))}</td>
                      <td>
                        <label className="sr-only" htmlFor={`status-${order.id}`}>
                          Ubah status {order.id}
                        </label>
                        <select
                          id={`status-${order.id}`}
                          value={order.status}
                          onChange={(event) => handleStatusChange(order.id, event.target.value as OrderStatus)}
                        >
                          {(Object.keys(statusLabels) as OrderStatus[]).map((status) => (
                            <option value={status} key={status}>
                              {statusLabels[status]}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8}>Tidak ada order yang cocok dengan filter saat ini.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section admin-security" aria-labelledby="dashboard-security-title">
        <div className="container info-split">
          <article className="info-card">
            <p className="eyebrow">Accessibility</p>
            <h2 id="dashboard-security-title">Tetap ramah keyboard dan screen reader</h2>
            <p>
              Dashboard memakai tabel semantic, caption, label tersembunyi untuk select status, region scroll keyboard, dan
              live status agar perubahan filter tetap terbaca oleh assistive technology.
            </p>
          </article>
          <article className="info-card">
            <p className="eyebrow">Security note</p>
            <h2>Demo aman untuk portfolio</h2>
            <p>
              Data order bersifat dummy, tidak ada input yang disimpan, tidak memakai HTML injection, dan tidak ada akses admin
              asli. Untuk production, dashboard harus memakai login, role-based access, audit log, CSRF protection, dan server-side validation.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
