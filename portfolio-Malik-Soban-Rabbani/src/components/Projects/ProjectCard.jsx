function ProjectCard({ date, title, description, tags }) {
  return (
    <article className="project-card flex flex-col rounded-xl bg-white dark:bg-inkline border border-slate-200 dark:border-white/10 p-6 hover:-translate-y-1 hover:shadow-lg transition-all">
      {date && <p className="font-mono text-xs text-signal mb-2">{date}</p>}
      <h3 className="font-display font-semibold text-lg mb-2 text-ink dark:text-white">{title}</h3>
      <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-5 flex-1">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-mono text-xs bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300 px-2.5 py-1 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
