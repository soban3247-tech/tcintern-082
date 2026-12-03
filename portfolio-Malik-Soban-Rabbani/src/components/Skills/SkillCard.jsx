function SkillCard({ tag, title, description }) {
  return (
    <div className="skill-card group rounded-xl border border-slate-200 dark:border-white/10 bg-transparent dark:bg-ink/40 p-6 hover:border-signal/50 hover:shadow-md transition-all">
      <span className="font-mono text-xs text-signal">{tag}</span>
      <h3 className="font-display font-semibold text-lg mt-2 mb-2 text-ink dark:text-white">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

export default SkillCard;
