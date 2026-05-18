# Monexo Sportwear Website

Monexo adalah **website portfolio fiktif** untuk UMKM baju olahraga. Project ini dirancang sebagai katalog sportwear yang mobile-first, accessible, SEO-aware, aman untuk demo, dan siap deploy ke Vercel.

> Disclaimer: Monexo bukan brand asli. Semua produk, alamat, order, dan dashboard dibuat untuk kebutuhan portfolio web development.

## Project Summary

Monexo membantu UMKM sportwear menampilkan produk secara rapi, membangun trust lewat review dan FAQ, lalu mengarahkan checkout ke WhatsApp. Flow ini realistis untuk bisnis kecil yang belum siap memakai payment gateway atau full e-commerce.

**Tagline:** Move Easy. Look Sharp.  
**Positioning:** sportwear murah merakyat, stylish, dan nyaman.  
**Target user:** pria dan wanita usia 15-30 tahun yang butuh baju olahraga untuk gym, running, yoga, hiking, futsal, dan aktivitas harian.  
**Model transaksi MVP:** katalog + form checkout + WhatsApp message generator.

## Final Scope Hari 7

Hari 7 adalah tahap finishing deploy-ready:

- Polish responsive untuk layar kecil, tablet, dan desktop.
- Active navigation dengan `aria-current`.
- Loading state, error boundary, dan custom 404 page.
- Privacy & demo policy page.
- Sitemap dan robots final.
- Security headers lebih lengkap.
- README portfolio final.
- Final audit: build, typecheck, dan production audit.

## Main Features

### Customer Website

- Home page dengan hero, trust bar, best seller, why Monexo, preview review, preview FAQ, dan promo.
- Product catalog dengan search dan filter kategori.
- Product detail dinamis untuk 4 best seller.
- Product gallery, pilihan warna, pilihan ukuran, jumlah, subtotal, dan CTA checkout.
- Checkout WhatsApp form dengan validasi, preview pesan, dan submit ke WhatsApp.
- Testimonial page.
- FAQ page memakai native `<details>` dan `<summary>`.
- Size guide dengan semantic table.
- About dan Contact page.
- Privacy & demo policy page.

### Owner Demo

- Admin Dashboard dummy di `/admin`.
- Total produk, total stok, order pending, revenue simulasi.
- Best seller dan stok produk.
- Simulasi order masuk.
- Search dan filter order.
- Update status order dummy.
- Catatan accessibility dan cybersecurity untuk production upgrade.

## Routes

```txt
/
/products
/products/run13
/products/jmn10
/products/run24
/products/mn17
/checkout
/testimonials
/faq
/size-guide
/about
/contact
/privacy
/admin
/sitemap.xml
/robots.txt
```

## Tech Stack

```txt
Framework   : Next.js App Router
Language    : TypeScript
UI          : CSS custom properties + responsive CSS
Data        : Local TypeScript data
Checkout    : WhatsApp URL generator
Deployment  : Vercel-ready
Images      : next/image + WebP assets
```

## Folder Structure

```txt
app/
├── layout.tsx
├── page.tsx
├── globals.css
├── loading.tsx
├── error.tsx
├── not-found.tsx
├── robots.ts
├── sitemap.ts
├── admin/page.tsx
├── about/page.tsx
├── checkout/page.tsx
├── contact/page.tsx
├── faq/page.tsx
├── privacy/page.tsx
├── products/
│   ├── page.tsx
│   └── [id]/page.tsx
├── size-guide/page.tsx
└── testimonials/page.tsx

components/
├── AdminDashboard.tsx
├── CheckoutForm.tsx
├── ContactWhatsAppForm.tsx
├── FaqList.tsx
├── Footer.tsx
├── Header.tsx
├── ProductCard.tsx
├── ProductCatalog.tsx
├── ProductDetailClient.tsx
├── SectionHeader.tsx
├── SizeGuideTable.tsx
├── TestimonialCard.tsx
└── TrustBar.tsx

data/
├── admin.ts
├── content.ts
└── products.ts

lib/
├── format.ts
├── site.ts
└── whatsapp.ts

public/
├── site.webmanifest
└── images/
```

## Run Locally

```bash
npm install
npm run dev
```

Open:

```txt
http://localhost:3000
```

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Security Audit

```bash
npm run audit
```

## Deploy to Vercel

1. Push project ke GitHub.
2. Buka Vercel.
3. Import repository.
4. Framework preset: Next.js.
5. Build command: `npm run build`.
6. Output directory: biarkan default.
7. Deploy.

Setelah deploy, update `siteConfig.url` di `lib/site.ts` jika domain production berubah.

## Accessibility Checklist

- Skip link tersedia di layout utama.
- Semantic HTML: `main`, `section`, `article`, `aside`, `nav`, `footer`, `table`, `caption`, `fieldset`, `legend`, `details`, `summary`.
- Header navigation memakai `aria-current` untuk halaman aktif.
- Form checkout memakai label, error message, `aria-invalid`, dan `aria-describedby`.
- Result count dan admin changes memakai `aria-live`.
- Tabel dibungkus region scroll keyboard-friendly.
- Gambar memakai alt text deskriptif.
- Focus state memakai `:focus-visible`.
- Motion menghormati `prefers-reduced-motion`.
- Loading state memakai `aria-busy`.

## SEO Checklist

- Metadata global di `app/layout.tsx`.
- Metadata per halaman utama.
- Metadata produk dinamis.
- Sitemap tersedia di `/sitemap.xml`.
- Robots tersedia di `/robots.txt`.
- `/admin` diberi `noindex` dan disallow di robots.
- Heading hierarchy dibuat jelas.
- Konten halaman ditulis sesuai intent user: produk, ukuran, review, FAQ, checkout, contact.

## Cybersecurity Checklist

- Tidak memakai `dangerouslySetInnerHTML`.
- Input user tidak disimpan ke database atau localStorage.
- Pesan WhatsApp dibuat dari string biasa dan diencode memakai `encodeURIComponent`.
- Link eksternal WhatsApp memakai proteksi `noopener,noreferrer`.
- Security headers aktif di `next.config.mjs`:
  - `Content-Security-Policy`
  - `X-Content-Type-Options`
  - `X-Frame-Options`
  - `Referrer-Policy`
  - `Permissions-Policy`
  - `X-Permitted-Cross-Domain-Policies`
- Dashboard admin hanya demo publik, bukan admin production.

Untuk production asli, tambahkan autentikasi, role-based access control, server-side validation, CSRF protection, rate limiting, audit log, dan database permission rules.

## Business Flow

```txt
User buka website
→ Lihat produk dan review
→ Cek size guide dan FAQ
→ Pilih produk, warna, ukuran, jumlah
→ Isi checkout form
→ Website membuat pesan WhatsApp
→ Admin konfirmasi stok, ongkir, dan pembayaran
→ Order diproses manual oleh UMKM
```

## Product Data

Produk MVP:

1. Monexo Run13 Women Long Sleeve
2. Monexo JMN10 Men Short Sleeve
3. Monexo Run24 Women Sport Hijab Tee
4. Monexo MN17 Men Long Sleeve Jersey

Harga range: Rp28.000-Rp45.000.  
Ukuran MVP: L dan XL.  
Material copy: stretch sport fabric.  
Catatan: istilah “skecher” tidak dipakai karena bukan nama bahan kain yang umum.

## Final Audit Result

Final check yang disarankan sebelum deploy:

```bash
npm run typecheck
npm run build
npm run audit
```

Final check pada Hari 7: `npm run typecheck` berhasil, `npm run build` berhasil, dan `npm run audit` menunjukkan 0 vulnerability production.

## Future Roadmap

- Supabase/PostgreSQL untuk produk, stok, order, dan review.
- Auth untuk admin dashboard.
- CMS seperti Sanity atau Strapi.
- Payment gateway Midtrans/Xendit.
- Ongkir otomatis via API kurir.
- Invoice otomatis.
- Reseller atau affiliate flow.
- Blog SEO untuk growth marketing.

## Lighthouse Result

Mobile audit result:

- Performance: 85
- Accessibility: 100
- Best Practices: 100
- SEO: 100

Desktop audit result:

- Performance: 99
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## Online Access
https://monexo-sportwear-website.vercel.app

## Case Study Story
Project: Monexo Sportwear Website

Problem:
UMKM sportwear butuh website katalog yang mudah digunakan, responsive, dan bisa menerima order via WhatsApp tanpa sistem e-commerce kompleks.

Solution:
Membangun website katalog mobile-first dengan product catalog, product detail, checkout WhatsApp, testimonials, FAQ, size guide, contact page, dan admin dashboard dummy.

Tech Stack:
Next.js, TypeScript, Tailwind CSS, WhatsApp URL Generator, Vercel.

Key Features:
- Responsive mobile-first layout
- Accessible UI
- Product catalog
- Product detail
- WhatsApp checkout form
- Testimonials
- FAQ
- Size guide
- Contact with Google Maps
- Admin dashboard demo
- SEO metadata
- Security headers

Result:
Website portfolio UMKM yang siap dipresentasikan untuk calon client kecil-menengah.

## Pricing
Paket Basic UMKM - Rp500.000
- Landing page
- Katalog produk sederhana
- Checkout WhatsApp
- Responsive mobile
- Contact section
- Deploy ke Vercel

Paket Standard UMKM - Rp1.000.000 - Rp2.000.000
- Semua fitur Basic
- Product detail
- FAQ
- Testimoni
- Google Maps
- SEO basic
- Admin dashboard demo/simple

Paket Premium UMKM - Rp5.000.000+
- Semua fitur Standard
- Dashboard admin real
- Database produk
- Manajemen stok
- Payment gateway optional
- Analytics
