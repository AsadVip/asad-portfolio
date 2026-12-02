import { ProjectCard } from '../components/ProjectCard';
import { projectsData } from '../data/projects';

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-20 -mt-6 rounded-t-[2rem] bg-[#050505] pt-14 pb-14 sm:-mt-8 sm:rounded-t-[3.75rem] sm:pt-28 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Centered Giant Outlined PROJECTS Heading Matching 00:10 of Video */}
        <div className="mb-9 text-center sm:mb-16">
          <h2
            id="projects-heading"
            className="editorial-outline-white font-display text-[clamp(2.5rem,11vw,8rem)] leading-[0.9] font-black tracking-[-0.04em] uppercase"
          >
            PROJECTS
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[11px] font-medium tracking-[0.14em] text-[#A5A5A5] uppercase sm:mt-4 sm:text-sm">
            Selected websites, dental clinic platforms, and social media growth work
          </p>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="relative">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
