import type { FaqItem } from "@/data/content";

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details className="faq-item" key={item.id}>
          <summary>
            <span>{item.category}</span>
            {item.question}
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
