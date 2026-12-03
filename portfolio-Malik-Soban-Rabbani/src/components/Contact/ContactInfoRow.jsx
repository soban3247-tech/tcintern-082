function ContactInfoRow({ label, href, text }) {
  return (
    <div className="flex flex-wrap items-start gap-2 min-w-0">
      <dt className="text-slate-400 w-20">{label}</dt>
      <dd className="min-w-0 break-words">
        {href ? (
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="text-ink dark:text-white hover:text-signal transition-colors"
          >
            {text}
          </a>
        ) : (
          <span className="text-ink dark:text-white">{text}</span>
        )}
      </dd>
    </div>
  );
}

export default ContactInfoRow;
