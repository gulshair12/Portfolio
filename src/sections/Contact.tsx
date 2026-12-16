import { Mail, Linkedin, Github, ArrowUpRight, Phone } from "lucide-react";
import { profile } from "../data/portfolio";

const Contact = () => {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="section-padding"
      aria-labelledby="contact-heading"
    >
      <div className="container-shell">
        <div className="max-w-2xl">
          <p className="section-label mb-4">Contact</p>
          <h2 id="contact-heading" className="section-heading">
            Let&apos;s work together
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#525252] max-w-xl">
            Have a product idea, engineering challenge, or full stack
            opportunity? I&apos;d be glad to hear from you.
          </p>
        </div>

        <div className="mt-10 sm:mt-12 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div className="space-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-[#171717] hover:text-[#171717]"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E5E5] text-[#6B6B6B] group-hover:border-[#B58A3A] group-hover:text-[#B58A3A] transition-colors duration-200">
                <Mail className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs tracking-wide uppercase text-[#6B6B6B] mb-0.5">
                  Email
                </span>
                <span className="text-[15px] sm:text-base underline decoration-[#D4D4D4] underline-offset-4 group-hover:decoration-[#B58A3A] break-all">
                  {profile.email}
                </span>
              </span>
            </a>

            <div className="flex flex-wrap gap-x-6 gap-y-4 pt-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[15px] text-[#525252] hover:text-[#171717] transition-colors"
              >
                <Linkedin
                  className="w-4 h-4 text-[#6B6B6B] group-hover:text-[#B58A3A] transition-colors"
                  aria-hidden="true"
                />
                <span className="underline decoration-[#E5E5E5] underline-offset-4 group-hover:decoration-[#B58A3A]">
                  LinkedIn
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#9A9A9A]"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[15px] text-[#525252] hover:text-[#171717] transition-colors"
              >
                <Github
                  className="w-4 h-4 text-[#6B6B6B] group-hover:text-[#B58A3A] transition-colors"
                  aria-hidden="true"
                />
                <span className="underline decoration-[#E5E5E5] underline-offset-4 group-hover:decoration-[#B58A3A]">
                  GitHub
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#9A9A9A]"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <a
                href={profile.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[15px] text-[#525252] hover:text-[#171717] transition-colors"
              >
                <Phone
                  className="w-4 h-4 text-[#6B6B6B] group-hover:text-[#B58A3A] transition-colors"
                  aria-hidden="true"
                />
                <span className="underline decoration-[#E5E5E5] underline-offset-4 group-hover:decoration-[#B58A3A]">
                  WhatsApp
                </span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 text-[#9A9A9A]"
                  aria-hidden="true"
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>

              <a
                href={profile.resume.href}
                download={profile.resume.downloadName}
                className="group inline-flex items-center gap-2 text-[15px] text-[#525252] hover:text-[#171717] transition-colors"
              >
                <span
                  className="inline-flex items-center justify-center w-4 h-4 text-[#6B6B6B] group-hover:text-[#B58A3A] transition-colors font-medium text-[13px]"
                  aria-hidden="true"
                >
                  ↓
                </span>
                <span className="underline decoration-[#E5E5E5] underline-offset-4 group-hover:decoration-[#B58A3A]">
                  Resume
                </span>
              </a>
            </div>
          </div>

          <div className="text-sm text-[#6B6B6B] sm:text-right">
            <p className="flex items-center gap-2 sm:justify-end">
              <span
                className="inline-block w-1.5 h-1.5 rounded-full bg-[#B58A3A]"
                aria-hidden="true"
              />
              Available for freelance work
            </p>
            <p className="mt-2">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
