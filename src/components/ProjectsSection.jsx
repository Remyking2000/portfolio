import { projects } from "@/lib/projects";

export const ProjectsSection = () => (
  <section id="projects" className="relative px-4 pb-16 pt-4" aria-labelledby="projects-heading">
    <div className="container mx-auto max-w-5xl">
      <h2 id="projects-heading" className="mb-8 text-center text-3xl font-bold md:text-4xl">
        Featured <span className="text-primary">Projects</span>
      </h2>
      <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
        {Object.values(projects).map((project) => (
          <article key={project.name} className="card-hover flex flex-col overflow-hidden rounded-3xl border bg-card">
            <div className="h-44 bg-primary/10">
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className={project.logo ? "mx-auto h-full max-w-full object-contain p-5" : "h-full w-full object-cover"}
                style={{ objectPosition: project.imagePosition }}
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed">{project.description}</p>
              <ul className="mb-5 mt-3 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <li key={tool} className="rounded-full bg-primary/10 px-2 py-1 text-xs">
                    {tool}
                  </li>
                ))}
              </ul>
              <a
                href={project.url}
                aria-label={`View Project for ${project.name}`}
                className="cosmic-button mt-auto self-center"
              >
                View Project
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
