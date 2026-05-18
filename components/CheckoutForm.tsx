"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/data/products";
import { paymentMethods, shippingMethods } from "@/data/products";
import { formatRupiah } from "@/lib/format";
import { createCheckoutMessage, createWhatsAppCheckoutLink } from "@/lib/whatsapp";

type CheckoutFormProps = {
  products: Product[];
};

type CheckoutErrors = Partial<Record<keyof CheckoutState, string>>;

type CheckoutState = {
  customerName: string;
  phone: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
  address: string;
  paymentMethod: string;
  shippingMethod: string;
  note: string;
};

function getInitialProduct(products: Product[], productId: string | null) {
  return products.find((product) => product.id === productId) ?? products[0];
}

function sanitizeQuantity(rawValue: string | number) {
  const value = Number(rawValue);

  if (!Number.isFinite(value)) {
    return 1;
  }

  return Math.min(20, Math.max(1, Math.trunc(value)));
}

function validateCheckout(values: CheckoutState, selectedProduct: Product | undefined) {
  const errors: CheckoutErrors = {};
  const trimmedName = values.customerName.trim();
  const trimmedPhone = values.phone.trim();
  const trimmedAddress = values.address.trim();

  if (trimmedName.length < 2) {
    errors.customerName = "Nama minimal 2 karakter.";
  }

  if (!/^08\d{8,13}$/.test(trimmedPhone)) {
    errors.phone = "Nomor WhatsApp harus diawali 08 dan berisi 10-15 digit.";
  }

  if (!selectedProduct) {
    errors.productId = "Pilih produk terlebih dahulu.";
  }

  if (!values.color) {
    errors.color = "Pilih warna produk.";
  }

  if (!values.size) {
    errors.size = "Pilih ukuran produk.";
  }

  if (values.quantity < 1 || values.quantity > 20) {
    errors.quantity = "Jumlah harus antara 1 sampai 20.";
  }

  if (trimmedAddress.length < 10) {
    errors.address = "Alamat terlalu pendek. Tulis alamat lengkap.";
  }

  if (!values.paymentMethod) {
    errors.paymentMethod = "Pilih metode pembayaran.";
  }

  if (!values.shippingMethod) {
    errors.shippingMethod = "Pilih metode pengiriman.";
  }

  return errors;
}

export function CheckoutForm({ products }: CheckoutFormProps) {
  const searchParams = useSearchParams();
  const initialProduct = getInitialProduct(products, searchParams.get("product"));
  const initialColor = searchParams.get("color");
  const initialSize = searchParams.get("size");
  const initialQuantity = sanitizeQuantity(searchParams.get("qty") ?? 1);

  const [values, setValues] = useState<CheckoutState>({
    customerName: "",
    phone: "",
    productId: initialProduct.id,
    color: initialColor && initialProduct.colors.includes(initialColor) ? initialColor : initialProduct.colors[0],
    size: initialSize && initialProduct.sizes.includes(initialSize) ? initialSize : initialProduct.sizes[0],
    quantity: initialQuantity,
    address: "",
    paymentMethod: "QRIS",
    shippingMethod: "J&T",
    note: ""
  });
  const [errors, setErrors] = useState<CheckoutErrors>({});
  const [submitStatus, setSubmitStatus] = useState("");

  const selectedProduct = products.find((product) => product.id === values.productId) ?? products[0];
  const subtotal = selectedProduct.price * values.quantity;

  const orderPayload = useMemo(
    () => ({
      customerName: values.customerName.trim() || "-",
      phone: values.phone.trim() || "-",
      product: selectedProduct,
      color: values.color,
      size: values.size,
      quantity: values.quantity,
      address: values.address.trim() || "-",
      paymentMethod: values.paymentMethod,
      shippingMethod: values.shippingMethod,
      note: values.note.trim()
    }),
    [selectedProduct, values]
  );

  const previewMessage = useMemo(() => createCheckoutMessage(orderPayload), [orderPayload]);

  function updateField<Key extends keyof CheckoutState>(field: Key, value: CheckoutState[Key]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleProductChange(productId: string) {
    const nextProduct = products.find((product) => product.id === productId) ?? products[0];

    setValues((current) => ({
      ...current,
      productId: nextProduct.id,
      color: nextProduct.colors.includes(current.color) ? current.color : nextProduct.colors[0],
      size: nextProduct.sizes.includes(current.size) ? current.size : nextProduct.sizes[0]
    }));
    setErrors((current) => ({ ...current, productId: undefined, color: undefined, size: undefined }));
  }

  function decreaseQuantity() {
    updateField("quantity", Math.max(1, values.quantity - 1));
  }

  function increaseQuantity() {
    updateField("quantity", Math.min(20, values.quantity + 1));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitStatus("");

    const nextErrors = validateCheckout(values, selectedProduct);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitStatus("Ada data yang belum benar. Cek bagian yang ditandai merah.");
      return;
    }

    const safeOrder = {
      ...orderPayload,
      customerName: values.customerName.trim(),
      phone: values.phone.trim(),
      address: values.address.trim()
    };
    const whatsappUrl = createWhatsAppCheckoutLink(safeOrder);
    const popup = window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    if (!popup) {
      window.location.assign(whatsappUrl);
      return;
    }

    setSubmitStatus("WhatsApp dibuka. Admin akan konfirmasi stok, ongkir, dan pembayaran.");
  }

  return (
    <section className="section checkout-section" aria-labelledby="checkout-form-title">
      <div className="container checkout-grid">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <div className="checkout-form__head">
            <p className="eyebrow">Order form</p>
            <h2 id="checkout-form-title">Isi data order</h2>
            <p>Data hanya dipakai untuk membuat pesan WhatsApp. Website ini tidak menyimpan data pelanggan.</p>
          </div>

          {submitStatus ? (
            <div className={Object.keys(errors).length > 0 ? "form-alert form-alert--error" : "form-alert form-alert--success"} role="alert">
              {submitStatus}
            </div>
          ) : null}

          <div className="field-grid">
            <div className="form-field">
              <label htmlFor="customerName">Nama lengkap</label>
              <input
                id="customerName"
                name="customerName"
                value={values.customerName}
                onChange={(event) => updateField("customerName", event.target.value)}
                autoComplete="name"
                maxLength={80}
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? "customerName-error" : undefined}
                placeholder="Contoh: Reylucha Biel"
              />
              {errors.customerName ? <p className="field-error" id="customerName-error">{errors.customerName}</p> : null}
            </div>

            <div className="form-field">
              <label htmlFor="phone">Nomor WhatsApp</label>
              <input
                id="phone"
                name="phone"
                value={values.phone}
                onChange={(event) => updateField("phone", event.target.value.replace(/[^0-9]/g, ""))}
                inputMode="numeric"
                autoComplete="tel"
                maxLength={15}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                placeholder="Contoh: 089512345678"
              />
              {errors.phone ? <p className="field-error" id="phone-error">{errors.phone}</p> : null}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="productId">Produk</label>
            <select
              id="productId"
              name="productId"
              value={values.productId}
              onChange={(event) => handleProductChange(event.target.value)}
              aria-invalid={Boolean(errors.productId)}
              aria-describedby={errors.productId ? "productId-error" : undefined}
            >
              {products.map((product) => (
                <option value={product.id} key={product.id}>
                  {product.name} - {formatRupiah(product.price)}
                </option>
              ))}
            </select>
            {errors.productId ? <p className="field-error" id="productId-error">{errors.productId}</p> : null}
          </div>

          <fieldset className="option-fieldset" aria-describedby={errors.color ? "color-error" : undefined}>
            <legend>Pilih warna</legend>
            <div className="choice-row">
              {selectedProduct.colors.map((color) => (
                <button
                  className={values.color === color ? "choice-button is-active" : "choice-button"}
                  key={color}
                  type="button"
                  onClick={() => updateField("color", color)}
                  aria-pressed={values.color === color}
                >
                  {color}
                </button>
              ))}
            </div>
            {errors.color ? <p className="field-error" id="color-error">{errors.color}</p> : null}
          </fieldset>

          <fieldset className="option-fieldset" aria-describedby={errors.size ? "size-error" : undefined}>
            <legend>Pilih ukuran</legend>
            <div className="choice-row">
              {selectedProduct.sizes.map((size) => (
                <button
                  className={values.size === size ? "choice-button is-active" : "choice-button"}
                  key={size}
                  type="button"
                  onClick={() => updateField("size", size)}
                  aria-pressed={values.size === size}
                >
                  {size}
                </button>
              ))}
            </div>
            {errors.size ? <p className="field-error" id="size-error">{errors.size}</p> : null}
          </fieldset>

          <div className="quantity-control quantity-control--form" aria-labelledby="checkout-quantity-title">
            <h3 id="checkout-quantity-title">Jumlah</h3>
            <div className="quantity-control__buttons">
              <button type="button" onClick={decreaseQuantity} aria-label="Kurangi jumlah produk">
                −
              </button>
              <input
                aria-label="Jumlah produk"
                value={values.quantity}
                onChange={(event) => updateField("quantity", sanitizeQuantity(event.target.value))}
                inputMode="numeric"
                maxLength={2}
              />
              <button type="button" onClick={increaseQuantity} aria-label="Tambah jumlah produk">
                +
              </button>
            </div>
            {errors.quantity ? <p className="field-error">{errors.quantity}</p> : null}
          </div>

          <div className="form-field">
            <label htmlFor="address">Alamat lengkap</label>
            <textarea
              id="address"
              name="address"
              value={values.address}
              onChange={(event) => updateField("address", event.target.value)}
              autoComplete="street-address"
              maxLength={260}
              rows={4}
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "address-error" : undefined}
              placeholder="Tulis alamat lengkap agar admin bisa cek ongkir."
            />
            {errors.address ? <p className="field-error" id="address-error">{errors.address}</p> : null}
          </div>

          <fieldset className="option-fieldset" aria-describedby={errors.paymentMethod ? "payment-error" : undefined}>
            <legend>Metode pembayaran</legend>
            <div className="choice-row">
              {paymentMethods.map((method) => (
                <button
                  className={values.paymentMethod === method ? "choice-button is-active" : "choice-button"}
                  key={method}
                  type="button"
                  onClick={() => updateField("paymentMethod", method)}
                  aria-pressed={values.paymentMethod === method}
                >
                  {method}
                </button>
              ))}
            </div>
            {errors.paymentMethod ? <p className="field-error" id="payment-error">{errors.paymentMethod}</p> : null}
          </fieldset>

          <fieldset className="option-fieldset" aria-describedby={errors.shippingMethod ? "shipping-error" : undefined}>
            <legend>Metode pengiriman</legend>
            <div className="choice-row">
              {shippingMethods.map((method) => (
                <button
                  className={values.shippingMethod === method ? "choice-button is-active" : "choice-button"}
                  key={method}
                  type="button"
                  onClick={() => updateField("shippingMethod", method)}
                  aria-pressed={values.shippingMethod === method}
                >
                  {method}
                </button>
              ))}
            </div>
            {errors.shippingMethod ? <p className="field-error" id="shipping-error">{errors.shippingMethod}</p> : null}
          </fieldset>

          <div className="form-field">
            <label htmlFor="note">Catatan tambahan opsional</label>
            <textarea
              id="note"
              name="note"
              value={values.note}
              onChange={(event) => updateField("note", event.target.value)}
              maxLength={180}
              rows={3}
              placeholder="Contoh: Tolong konfirmasi stok dulu ya."
            />
          </div>

          <button className="button button--primary checkout-submit" type="submit">
            Kirim ke WhatsApp
          </button>
        </form>

        <aside className="checkout-summary" aria-labelledby="order-summary-title">
          <div className="summary-card">
            <p className="eyebrow">Order summary</p>
            <h2 id="order-summary-title">Ringkasan order</h2>
            <div className="summary-product">
              <Image src={selectedProduct.image} alt={selectedProduct.imageAlt} width={180} height={180} sizes="120px" />
              <div>
                <h3>{selectedProduct.name}</h3>
                <p>{values.color} / {values.size} / {values.quantity} item</p>
                <strong>{formatRupiah(subtotal)}</strong>
              </div>
            </div>
            <dl className="summary-list">
              <div>
                <dt>Ongkir</dt>
                <dd>Dikonfirmasi admin</dd>
              </div>
              <div>
                <dt>Payment</dt>
                <dd>{values.paymentMethod}</dd>
              </div>
              <div>
                <dt>Kurir</dt>
                <dd>{values.shippingMethod}</dd>
              </div>
            </dl>
          </div>

          <div className="summary-card">
            <div className="summary-card__head">
              <p className="eyebrow">WhatsApp preview</p>
              <Link href={`/products/${selectedProduct.id}`}>Lihat detail</Link>
            </div>
            <pre className="wa-preview" aria-live="polite" aria-label="Preview pesan WhatsApp">
              {previewMessage}
            </pre>
          </div>

          <div className="summary-card policy-note" role="note">
            <strong>Catatan aman:</strong>
            <p>Jangan kirim bukti transfer ke pihak selain admin Monexo. Admin hanya konfirmasi melalui nomor WhatsApp resmi dummy project.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
