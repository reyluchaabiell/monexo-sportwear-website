"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/size-guide", label: "Size Guide" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" }
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="promo-bar" role="note">
        New Customer Deal: hemat Rp5.000 untuk order pertama via WhatsApp.
      </div>
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="Monexo homepage">
          <Image src="/images/logo.webp" alt="Logo Monexo" width={112} height={72} priority />
        </Link>
        <nav className="nav" aria-label="Navigasi utama">
          {navigation.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <Link href={item.href} key={item.href} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="header-actions">
          <details className="mobile-menu">
            <summary aria-label="Buka menu navigasi">Menu</summary>
            <nav aria-label="Navigasi mobile">
              {navigation.map((item) => {
                const active = isActivePath(pathname, item.href);
                return (
                  <Link href={item.href} key={item.href} aria-current={active ? "page" : undefined}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </details>
          <Link className="button button--small button--primary" href="/checkout">
            Order WA
          </Link>
        </div>
      </div>
    </header>
  );
}
