import type { Testimonial } from "@/data/content";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="testimonial-card" aria-labelledby={`${testimonial.id}-title`}>
      <div className="testimonial-card__head">
        <div>
          <p className="rating-stars" aria-label={`${testimonial.rating} dari 5 bintang`}>
            ★★★★★
          </p>
          <h3 id={`${testimonial.id}-title`}>{testimonial.title}</h3>
        </div>
        <p className="testimonial-card__variant">{testimonial.variant}</p>
      </div>
      <blockquote>“{testimonial.quote}”</blockquote>
      <footer>
        <span>{testimonial.name}</span>
        <time dateTime={testimonial.date}>{testimonial.date}</time>
      </footer>
      <ul className="tag-list" aria-label={`Highlight review dari ${testimonial.name}`}>
        {testimonial.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  );
}
