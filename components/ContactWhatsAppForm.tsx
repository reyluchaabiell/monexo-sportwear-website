"use client";

import { FormEvent, useMemo, useState } from "react";
import { contactInfo } from "@/data/content";

const topics = ["Tanya stok", "Tanya ukuran", "Tanya pengiriman", "Tanya retur", "Kerja sama"] as const;

type ContactState = {
  name: string;
  topic: string;
  message: string;
};

const initialState: ContactState = {
  name: "",
  topic: topics[0],
  message: ""
};

function createContactMessage(values: ContactState) {
  return [
    "Halo Monexo, saya ingin bertanya:",
    "",
    `Nama: ${values.name.trim() || "-"}`,
    `Topik: ${values.topic}`,
    `Pesan: ${values.message.trim() || "-"}`,
    "",
    "Mohon bantuannya. Terima kasih."
  ].join("\n");
}

export function ContactWhatsAppForm() {
  const [values, setValues] = useState<ContactState>(initialState);
  const [error, setError] = useState("");

  const preview = useMemo(() => createContactMessage(values), [values]);

  function updateField<Key extends keyof ContactState>(field: Key, value: ContactState[Key]) {
    setValues((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (values.name.trim().length < 2) {
      setError("Nama minimal 2 karakter.");
      return;
    }

    if (values.message.trim().length < 10) {
      setError("Pesan minimal 10 karakter agar admin paham konteksnya.");
      return;
    }

    const url = `https://wa.me/${contactInfo.whatsappNumber}?text=${encodeURIComponent(preview)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="section contact-form-section" aria-labelledby="contact-form-title">
      <div className="container contact-form-grid">
        <form className="checkout-form" onSubmit={handleSubmit} noValidate>
          <div className="checkout-form__head">
            <p className="eyebrow">Quick support</p>
            <h2 id="contact-form-title">Tanya admin tanpa mengetik format dari nol.</h2>
            <p>Isi form pendek ini, lalu website akan membuat pesan WhatsApp yang rapi.</p>
          </div>

          {error ? (
            <p className="form-alert form-alert--error" role="alert">
              {error}
            </p>
          ) : null}

          <div className="form-field">
            <label htmlFor="contact-name">Nama</label>
            <input
              id="contact-name"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              autoComplete="name"
              aria-invalid={error.includes("Nama")}
              placeholder="Nama kamu"
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-topic">Topik</label>
            <select id="contact-topic" value={values.topic} onChange={(event) => updateField("topic", event.target.value)}>
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Pesan</label>
            <textarea
              id="contact-message"
              value={values.message}
              onChange={(event) => updateField("message", event.target.value)}
              aria-invalid={error.includes("Pesan")}
              placeholder="Contoh: Kak, ukuran XL untuk tinggi 175 cm dan berat 70 kg cocok tidak?"
            />
          </div>

          <button className="button button--primary checkout-submit" type="submit">
            Kirim pertanyaan ke WhatsApp
          </button>
        </form>

        <aside className="summary-card" aria-labelledby="contact-preview-title">
          <div className="summary-card__head">
            <h2 id="contact-preview-title">Preview pesan</h2>
          </div>
          <pre className="wa-preview" aria-live="polite">{preview}</pre>
        </aside>
      </div>
    </section>
  );
}
