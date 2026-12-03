function SectionTitle({ eyebrow, title, description }) {
  return (
    <>
      <p className="font-mono text-signal text-sm mb-3">{eyebrow}</p>
      <h2 className={`font-display font-bold text-3xl sm:text-4xl ${description ? 'mb-4' : 'mb-6'}`}>
        {title}
      </h2>
      {description && <p className="text-slate-600 max-w-2xl mb-14">{description}</p>}
    </>
  );
}

export default SectionTitle;
