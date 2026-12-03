import ProjectCard from './ProjectCard';
import SectionTitle from '../UI/SectionTitle';

function Projects({ eyebrow, title, description, items }) {
  return (
    <section id="projects" className="bg-paper dark:bg-ink py-24 md:py-28 transition-colors">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle eyebrow={eyebrow} title={title} description={description} />

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((project) => (
            <ProjectCard
              key={project.title}
              date={project.date}
              title={project.title}
              description={project.description}
              tags={project.tags}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
