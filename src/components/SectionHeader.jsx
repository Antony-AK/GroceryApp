export default function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.16em] text-leaf-600">{eyebrow}</p>}
        <h2 className="text-xl font-extrabold text-ink">{title}</h2>
      </div>
      {action}
    </div>
  );
}
