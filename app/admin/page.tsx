import type { Metadata } from "next";
import { AdminDashboard } from "@/components/AdminDashboard";

export const metadata: Metadata = {
  title: "Admin Dashboard Demo",
  description:
    "Dashboard dummy Monexo untuk owner UMKM melihat total produk, stok, best seller, simulasi order, dan status order.",
  robots: {
    index: false,
    follow: false
  }
};

export default function AdminPage() {
  return (
    <main id="main-content">
      <section className="page-hero admin-hero" aria-labelledby="admin-title">
        <div className="container page-hero__inner">
          <p className="eyebrow">Admin dashboard demo</p>
          <h1 id="admin-title">Owner control room</h1>
          <p>
            Panel dummy untuk membaca kesehatan bisnis Monexo: total produk, stok, best seller, order masuk, dan status
            order. Ini dibuat untuk portfolio, bukan admin production.
          </p>
        </div>
      </section>
      <AdminDashboard />
    </main>
  );
}
