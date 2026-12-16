import { experiences } from "../data/portfolio";

const Experience = () => {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="section-padding"
      aria-labelledby="experience-heading"
    >
      <div className="container-shell">
        <div className="mb-10 sm:mb-12">
          <h2
            id="experience-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]"
          >
            Professional Experience
          </h2>
        </div>

        <div className="space-y-10 sm:space-y-12">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="grid gap-3 sm:gap-6 sm:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[240px_minmax(0,1fr)]"
            >
              <div>
                <p className="text-sm text-[#6B6B6B]">{exp.period}</p>
                <p className="mt-1 text-sm text-[#6B6B6B]">{exp.location}</p>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#171717]">
                  {exp.role}
                </h3>
                <p className="mt-1 text-base text-[#525252]">{exp.company}</p>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="text-[15px] leading-relaxed text-[#525252] pl-4 relative"
                    >
                      <span
                        className="absolute left-0 top-[0.7em] w-1 h-1 rounded-full bg-[#B58A3A]"
                        aria-hidden="true"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
