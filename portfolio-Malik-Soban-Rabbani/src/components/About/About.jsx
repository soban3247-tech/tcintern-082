import { useState } from 'react';
import ProfileStat from './ProfileStat';
import SectionTitle from '../UI/SectionTitle';

function About({ eyebrow, title, paragraphs, profileLabel, stats }) {
  const [expanded, setExpanded] = useState(false);
  const visibleParagraphs = expanded ? paragraphs : paragraphs.slice(0, 1);
  const hasMore = paragraphs.length > 1;

  return (
    <section id="about" className="bg-paper dark:bg-ink py-24 md:py-28 transition-colors">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-5 gap-14">
        <div className="md:col-span-3">
          <SectionTitle eyebrow={eyebrow} title={title} />

          {visibleParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className={`text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed ${
                index < visibleParagraphs.length - 1 ? 'mb-4' : ''
              }`}
            >
              {paragraph}
            </p>
          ))}

          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="mt-4 font-mono text-sm text-signal hover:text-signal/80 transition-colors"
            >
              {expanded ? 'Show Less −' : 'Show More +'}
            </button>
          )}
        </div>

        <div className="md:col-span-2">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-inkline p-6 shadow-sm transition-colors">
            <p className="font-mono text-xs text-slate-400 mb-4 uppercase tracking-wide">
              {profileLabel}
            </p>
            <dl className="space-y-4 text-sm">
              {stats.map((stat, index) => (
                <ProfileStat
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  isLast={index === stats.length - 1}
                />
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
