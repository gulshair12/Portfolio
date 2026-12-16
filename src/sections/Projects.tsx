import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";

const Projects = () => {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="section-padding"
      aria-labelledby="projects-heading"
    >
      <div className="container-shell">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2
            id="projects-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]"
          >
            Projects
          </h2>
          
        </div>

        <div className="grid gap-x-8 gap-y-8 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="flex gap-4">
                <div className="shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-md border border-[#E5E5E5] bg-[#FAFAFA] overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={project.image}
                    alt={`${project.title} logo`}
                    className="w-full h-full object-contain"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#171717] group-hover:text-[#171717]">
                      <span className="underline decoration-transparent group-hover:decoration-[#B58A3A] underline-offset-4 transition-colors duration-200">
                        {project.title}
                      </span>
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 mt-1 shrink-0 text-[#A3A3A3] group-hover:text-[#B58A3A] transition-colors duration-200"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#525252]">
                    {project.description}
                  </p>
                  <p className="mt-2 text-xs text-[#6B6B6B]">
                    {project.techStack.join(" · ")}
                  </p>
                </div>
              </div>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
