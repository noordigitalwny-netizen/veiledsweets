export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="text-xs font-semibold tracking-[0.22em] text-rose-deep uppercase">{eyebrow}</p>}
      <Tag className="mt-3 font-serif text-4xl leading-tight font-semibold text-cocoa sm:text-5xl">{title}</Tag>
      {intro && <p className="mt-4 text-base leading-relaxed text-mocha sm:text-lg">{intro}</p>}
    </div>
  );
}
