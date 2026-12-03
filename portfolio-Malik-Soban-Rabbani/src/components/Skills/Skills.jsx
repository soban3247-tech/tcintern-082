import SkillCard from './SkillCard';
import SectionTitle from '../UI/SectionTitle';

function Skills({ eyebrow, title, description, items }) {
  return (
    <section
      id="skills"
      className="bg-white dark:bg-inkline py-24 md:py-28 border-y border-slate-100 dark:border-white/10 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle eyebrow={eyebrow} title={title} description={description} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((skill) => (
            <SkillCard
              key={skill.title}
              tag={skill.tag}
              title={skill.title}
              description={skill.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
