import ContactInfoRow from './ContactInfoRow';
import SectionTitle from '../UI/SectionTitle';

function Contact({ eyebrow, title, description, info }) {
  return (
    <section
      id="contact"
      className="bg-white dark:bg-inkline py-24 md:py-28 border-t border-slate-100 dark:border-white/10 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle eyebrow={eyebrow} title={title} />
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 max-w-xl">
          {description}
        </p>
        <dl className="grid sm:grid-cols-2 gap-5 font-mono text-sm">
          {info.map((row) => (
            <ContactInfoRow key={row.label} label={row.label} href={row.href} text={row.text} />
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Contact;
