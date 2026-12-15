export function SectionHeading({ eyebrow, title, accent, copy, align = "left" }: { eyebrow: string; title: string; accent?: string; copy?: string; align?: "left" | "center" }) {
  return <div className={`section-heading ${align === "center" ? "center" : ""}`}><span className="eyebrow"><i />{eyebrow}</span><h2>{title}{accent && <> <em>{accent}</em></>}</h2>{copy && <p>{copy}</p>}</div>;
}
