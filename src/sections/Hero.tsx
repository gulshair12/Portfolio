import { ArrowDown } from "lucide-react";
import { profile } from "../data/portfolio";

const Hero = () => {
  return (
    <section
      id="introduction"
      tabIndex={-1}
      className="pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 lg:pb-14"
      aria-label="Introduction"
    >
      <div className="container-shell">
        <div className="grid gap-10 lg:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-start">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.14em] uppercase text-[#6B6B6B] mb-5">
              {profile.role}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#171717] leading-[1.08] text-balance">
              {profile.name}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#525252] max-w-2xl">
              I build thoughtful, reliable web applications that put people
              first. With 4+ years of experience, I turn complex ideas into
              polished, scalable products that are easy to use and built to
              last.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-[#171717] rounded-md hover:bg-[#333333] transition-colors duration-200"
              >
                Get in touch
              </a>
              <a
                href={profile.resume.href}
                download={profile.resume.downloadName}
                className="inline-flex items-center text-sm font-medium text-[#171717] underline decoration-[#D4D4D4] underline-offset-4 hover:decoration-[#B58A3A] transition-colors duration-200"
              >
                Download resume
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-[#525252] hover:text-[#171717] underline decoration-[#E5E5E5] underline-offset-4 hover:decoration-[#B58A3A] transition-colors duration-200"
              >
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-[#525252] hover:text-[#171717] underline decoration-[#E5E5E5] underline-offset-4 hover:decoration-[#B58A3A] transition-colors duration-200"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="w-full max-w-[420px] lg:max-w-none lg:justify-self-end">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <img
                src="/1740215248428.jpg"
                alt={`Portrait of ${profile.name}`}
                className="w-full h-full object-cover"
                width={800}
                height={1000}
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
