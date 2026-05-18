import type { Product } from "@/data/products";
import { formatRupiah } from "./format";

const WHATSAPP_NUMBER = "6289512565802";

export type CheckoutOrder = {
  customerName: string;
  phone: string;
  product: Product;
  color: string;
  size: string;
  quantity: number;
  address: string;
  paymentMethod: string;
  shippingMethod: string;
  note?: string;
};

export function createWhatsAppProductLink(product: Product) {
  const message = [
    "Halo Monexo, saya ingin tanya/order produk:",
    "",
    `Produk: ${product.name}`,
    `Harga: ${formatRupiah(product.price)}`,
    `Ukuran tersedia: ${product.sizes.join(", ")}`,
    `Warna tersedia: ${product.colors.join(", ")}`,
    "",
    "Mohon konfirmasi stok, ongkir, dan cara pembayaran. Terima kasih."
  ].join("\n");

  return createWhatsAppUrl(message);
}

export function createCheckoutMessage(order: CheckoutOrder) {
  const subtotal = order.product.price * order.quantity;

  return [
    "Halo Monexo, saya ingin order:",
    "",
    `Nama: ${order.customerName}`,
    `Nomor WA: ${order.phone}`,
    `Produk: ${order.product.name}`,
    `Warna: ${order.color}`,
    `Ukuran: ${order.size}`,
    `Jumlah: ${order.quantity}`,
    `Estimasi harga produk: ${formatRupiah(subtotal)}`,
    `Alamat: ${order.address}`,
    `Metode pembayaran: ${order.paymentMethod}`,
    `Metode pengiriman: ${order.shippingMethod}`,
    `Catatan: ${order.note?.trim() || "-"}`,
    "",
    "Mohon konfirmasi stok, ongkir, dan total pembayaran. Terima kasih."
  ].join("\n");
}

export function createWhatsAppCheckoutLink(order: CheckoutOrder) {
  return createWhatsAppUrl(createCheckoutMessage(order));
}

function createWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
