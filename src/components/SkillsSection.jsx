import { projects } from "@/lib/projects";

const skillGroups = [
  {
    title: "Frontend & UI",
    description: "Responsive pages, forms, and reusable components.",
    tools: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    project: projects.laces,
  },
  {
    title: "Backend & data",
    description: "APIs, database design, and the logic behind stock and orders.",
    tools: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"],
    project: projects.jocta,
  },
  {
    title: "Integrations & automation",
    description: "Connecting apps to AI services, external data, WhatsApp, and email.",
    tools: ["Gemini API", "PubChem", "WhatsApp", "Nodemailer"],
    project: projects.chemai,
  },
  {
    title: "Interactive web",
    description: "Interactive maps, scroll-driven animation, and 3D experiments for the browser.",
    tools: ["GSAP", "Three.js", "React Three Fiber", "Leaflet"],
    project: projects.voyageon,
  },
];

export const SkillsSection = () => (
  <section id="skills" className="relative px-4 py-24" aria-labelledby="skills-heading">
    <div className="container mx-auto max-w-5xl">
      <h2 id="skills-heading" className="mb-12 text-center text-3xl font-bold md:text-4xl">
        My <span className="text-primary">Skills</span>
      </h2>
      <div className="grid gap-6 text-left sm:grid-cols-2">
        {skillGroups.map(({ title, description, tools, project }) => (
          <article key={title} className="flex flex-col rounded-3xl border bg-card p-6">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{description}</p>
            <ul className="mb-5 mt-4 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li key={tool} className="rounded-full bg-primary/10 px-3 py-1 text-sm">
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
          </article>
        ))}
      </div>
    </div>
  </section>
);
