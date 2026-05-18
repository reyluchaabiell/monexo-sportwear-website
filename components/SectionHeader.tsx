type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  text: string;
  actionHref?: string;
  actionLabel?: string;
  inverted?: boolean;
};

export function SectionHeader({ eyebrow, title, text, actionHref, actionLabel, inverted }: SectionHeaderProps) {
  return (
    <div className={inverted ? "section-header section-header--inverted" : "section-header"}>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {actionHref && actionLabel ? (
        <a className={inverted ? "button button--light" : "button button--ghost"} href={actionHref}>
          {actionLabel}
        </a>
      ) : null}
    </div>
  );
}
