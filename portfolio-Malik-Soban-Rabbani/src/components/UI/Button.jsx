const VARIANTS = {
  primary: 'bg-signal text-ink hover:bg-signal/90',
  secondary: 'border border-white/20 text-white hover:border-signal hover:text-signal',
  outline: 'border border-signal/40 text-signal hover:bg-signal hover:text-ink',
  dark: 'bg-ink text-white hover:bg-signal hover:text-ink',
};

function Button({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
}) {
  const classes = `inline-flex items-center rounded-md px-6 py-3 text-sm font-medium transition-colors ${
    VARIANTS[variant] || VARIANTS.primary
  } ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export default Button;
