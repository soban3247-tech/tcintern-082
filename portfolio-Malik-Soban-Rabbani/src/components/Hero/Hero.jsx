import Button from '../UI/Button';

function Hero({ eyebrow, name, title, description, primaryCta, secondaryCta, terminal }) {
  return (
    <section id="home" className="relative bg-ink text-white pt-16 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#16C7A8 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      ></div>

      <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32 grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3">
          <p className="font-mono text-signal text-sm mb-4">{eyebrow}</p>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-tight tracking-tight mb-4">
            {name}
          </h1>

          <h2 className="font-mono text-slate-400 text-base sm:text-lg mb-6">&gt; {title}</h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-10">
            {description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Button href={primaryCta.href} variant="primary">
              {primaryCta.label}
            </Button>
            <Button href={secondaryCta.href} variant="secondary">
              {secondaryCta.label}
            </Button>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="rounded-xl border border-white/10 bg-inkline/60 shadow-2xl shadow-black/40 overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10 bg-white/5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-signal/70"></span>
              <span className="ml-3 font-mono text-xs text-slate-400">{terminal.filename}</span>
            </div>

            <div className="p-5 font-mono text-[13px] leading-7">
              {terminal.lines.map((line, index) => (
                <div key={index} className={index > 0 ? 'mt-2' : ''}>
                  <p>
                    <span className="text-signal">$</span>{' '}
                    <span className="text-slate-300">{line.command}</span>
                  </p>
                  <p className={line.highlight ? 'text-flare' : 'text-slate-400'}>
                    {line.output}
                  </p>
                </div>
              ))}
              <p className="mt-2">
                <span className="text-signal">$</span> <span className="animate-pulse">_</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
