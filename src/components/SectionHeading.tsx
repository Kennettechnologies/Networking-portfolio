export default function SectionHeading({
  title,
  intro,
  level = 2,
}: {
  title: string;
  intro?: string;
  level?: 1 | 2;
}) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <div className="mb-10 max-w-2xl">
      <Tag
        className={`font-display font-semibold text-ink ${
          level === 1 ? "text-h1" : "text-h2"
        }`}
      >
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lead text-body">{intro}</p>}
    </div>
  );
}
