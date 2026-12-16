import type { ReactNode } from "react";
import { skillGroups } from "../data/portfolio";

const iconClass = "w-3.5 h-3.5 text-[#6B6B6B]";

function getSkillIcon(label: string): ReactNode {
  const l = label.toLowerCase();

  const base = (children: ReactNode, key = label) => (
    <svg
      key={key}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={iconClass}
      aria-hidden="true"
    >
      {children}
    </svg>
  );

  if (l.includes("react")) {
    return base(
      <>
        <circle cx="12" cy="12" r="2" />
        <ellipse cx="12" cy="12" rx="9" ry="4.5" />
        <ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(60 12 12)" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="4.5"
          transform="rotate(120 12 12)"
        />
      </>,
    );
  }
  if (l.includes("next")) {
    return base(
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M9 9v6l6-6v6" />
      </>,
    );
  }
  if (l.includes("javascript") || l === "js") {
    return base(
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M10 9v5a1.5 1.5 0 0 0 3 0M15 9h-2.5a1 1 0 1 0 0 2H14a1 1 0 1 1 0 2h-2.5" />
      </>,
    );
  }
  if (l.includes("typescript")) {
    return base(
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M9 9h4M11 9v6M16 11.5c-.5-.5-2-.5-2 .5s2 .5 2 1.5-1.5 1-2.5.5" />
      </>,
    );
  }
  if (l.includes("redux")) {
    return base(
      <>
        <path d="M7 14c-2-2-1-5 2-6s6 0 7 3-1 6-4 6" />
        <circle cx="8.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="9.5" r="1" fill="currentColor" stroke="none" />
        <circle cx="13.5" cy="15" r="1" fill="currentColor" stroke="none" />
      </>,
    );
  }
  if (l.includes("tanstack") || l.includes("query")) {
    return base(
      <>
        <path d="M4 12h4l2 5 4-10 2 5h4" />
      </>,
    );
  }
  if (l.includes("tailwind")) {
    return base(
      <>
        <path d="M6 10c2-4 6-4 8-2s4 2 4 2c-2 4-6 4-8 2s-4-2-4-2Z" />
        <path d="M6 16c2-4 6-4 8-2s2 1 4 2" />
      </>,
    );
  }
  if (l.includes("material")) {
    return base(
      <>
        <path d="M12 3 4 7l8 4 8-4-8-4Z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 17 8 4 8-4" />
      </>,
    );
  }
  if (l.includes("html")) {
    return base(
      <>
        <path d="m7 7 1 10 4 1 4-1 1-10H7Z" />
        <path d="M9 10h6l-.3 3H10l.2 2 1.8.5 1.8-.5.1-1" />
      </>,
    );
  }
  if (l.includes("css")) {
    return base(
      <>
        <path d="m7 7 1 10 4 1 4-1 1-10H7Z" />
        <path d="M9 10h6l-.5 5-2.5.7-2.5-.7-.1-1.5" />
      </>,
    );
  }
  if (l.includes("responsive")) {
    return base(
      <>
        <rect x="3" y="5" width="13" height="10" rx="1.5" />
        <path d="M8 19h8M16 9h5v8h-5z" />
      </>,
    );
  }
  if (l.includes("accessibility") || l.includes("wcag")) {
    return base(
      <>
        <circle cx="12" cy="6" r="1.5" />
        <path d="M7 9h10M12 7.5V20M9 20l3-6 3 6" />
      </>,
    );
  }
  if (l.includes("node")) {
    return base(
      <>
        <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
        <path d="M12 8v8M9 10l3-2 3 2" />
      </>,
    );
  }
  if (l.includes("express")) {
    return base(
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M8 12h8M12 8v8" />
      </>,
    );
  }
  if (l.includes("rest") || l.includes("api")) {
    return base(
      <>
        <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 7l-2 10" />
      </>,
    );
  }
  if (l.includes("auth")) {
    return base(
      <>
        <rect x="6" y="10" width="12" height="9" rx="2" />
        <path d="M9 10V7a3 3 0 1 1 6 0v3" />
      </>,
    );
  }
  if (l.includes("mongo")) {
    return base(
      <>
        <path d="M12 3s5 3 5 8-2 7-5 10c-3-3-5-5-5-10s5-8 5-8Z" />
        <path d="M12 7v12" />
      </>,
    );
  }
  if (l.includes("mongoose")) {
    return base(
      <>
        <path d="M4 10c2-4 6-5 8-3s6-1 8 3c-2 4-6 5-8 3s-6 1-8-3Z" />
      </>,
    );
  }
  if (l.includes("postgre")) {
    return base(
      <>
        <ellipse cx="12" cy="6" rx="6" ry="2.5" />
        <path d="M6 6v6c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6" />
        <path d="M6 12v3c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-3" />
      </>,
    );
  }
  if (l.includes("sql") || l.includes("data model")) {
    return base(
      <>
        <ellipse cx="12" cy="6" rx="6" ry="2.5" />
        <path d="M6 6v9c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6" />
        <path d="M6 10.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" />
      </>,
    );
  }
  if (l.includes("supabase")) {
    return base(
      <>
        <path d="m7 20 5-8V4L7 12h5l-5 8Z" />
        <path d="m17 4-5 8v8l5-8h-5l5-8Z" />
      </>,
    );
  }
  if (l.includes("jest") || l.includes("vitest") || l.includes("test")) {
    return base(
      <>
        <path d="M9 3 7 9l4 3v7" />
        <path d="M15 3 17 9l-4 3" />
        <path d="M8 22h8" />
      </>,
    );
  }
  if (l.includes("playwright")) {
    return base(
      <>
        <path d="M7 7c3-2 7-2 10 0v6c0 3-2 6-5 7-3-1-5-4-5-7V7Z" />
        <path d="M10 11h4" />
      </>,
    );
  }
  if (l.includes("eslint") || l.includes("prettier")) {
    return base(
      <>
        <path d="m9 12 2 2 4-5" />
        <circle cx="12" cy="12" r="8" />
      </>,
    );
  }
  if (l.includes("ssr") || l.includes("csr") || l.includes("ssg")) {
    return base(
      <>
        <rect x="3" y="4" width="18" height="6" rx="1.5" />
        <rect x="3" y="14" width="18" height="6" rx="1.5" />
        <path d="M7 7h.01M7 17h.01" />
      </>,
    );
  }
  if (l.includes("code splitting") || l.includes("lazy")) {
    return base(
      <>
        <path d="M13 3 4 14h7l-1 7 10-12h-7l0-6Z" />
      </>,
    );
  }
  if (l.includes("webpack") || l.includes("performance")) {
    return base(
      <>
        <path d="M12 3v4M12 17v4M4.2 7.2l2.8 2.8M17 14l2.8 2.8M3 12h4M17 12h4M4.2 16.8 7 14M17 10l2.8-2.8" />
        <circle cx="12" cy="12" r="3" />
      </>,
    );
  }
  if (l.includes("ci") || l.includes("actions")) {
    return base(
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M3 12h6M15 12h6M12 3v6M12 15v6" />
      </>,
    );
  }
  if (l.includes("docker")) {
    return base(
      <>
        <path d="M4 14h16v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2Z" />
        <path d="M7 14v-2h2v2M10 14v-2h2v2M13 14v-2h2v2M10 11V9h2v2" />
      </>,
    );
  }
  if (l.includes("aws") || l.includes("cloud")) {
    return base(
      <>
        <path d="M7 18h10a3 3 0 0 0 0-6 4 4 0 0 0-7.7-1A3.5 3.5 0 0 0 7 18Z" />
      </>,
    );
  }
  if (l.includes("vercel") || l.includes("netlify")) {
    return base(
      <>
        <path d="m12 4 8 14H4l8-14Z" />
      </>,
    );
  }
  if (l.includes("gitlab")) {
    return base(
      <>
        <path d="m12 20-7-6 2-8 2 5h6l2-5 2 8-7 6Z" />
      </>,
    );
  }
  if (l.includes("github") || l.includes("git")) {
    return base(
      <>
        <circle cx="6" cy="6" r="1.5" />
        <circle cx="18" cy="6" r="1.5" />
        <circle cx="12" cy="18" r="1.5" />
        <path d="M7.2 7.2 10.8 16M16.8 7.2 13.2 16" />
      </>,
    );
  }
  if (l.includes("jira") || l.includes("trello") || l.includes("clickup")) {
    return base(
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </>,
    );
  }
  if (l.includes("vs code") || l.includes("cursor")) {
    return base(
      <>
        <path d="m16 4 4 2v12l-4 2-7-6-4 3-1-1V8l1-1 4 3 7-6Z" />
      </>,
    );
  }
  if (l.includes("claude") || l.includes("ai")) {
    return base(
      <>
        <path d="M12 3v3M12 18v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M3 12h3M18 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1" />
        <circle cx="12" cy="12" r="3.5" />
      </>,
    );
  }
  if (l.includes("postman")) {
    return base(
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m9 15 6-6M10 9l5 5" />
      </>,
    );
  }
  if (l.includes("figma")) {
    return base(
      <>
        <circle cx="10" cy="7" r="2" />
        <circle cx="10" cy="12" r="2" />
        <circle cx="10" cy="17" r="2" />
        <circle cx="15" cy="7" r="2" />
        <circle cx="15" cy="12" r="2" />
      </>,
    );
  }

  // default dot
  return base(
    <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />,
  );
}

const Skills = () => {
  return (
    <section
      id="stack"
      tabIndex={-1}
      className="section-padding"
      aria-labelledby="stack-heading"
    >
      <div className="container-shell">
        <div className="mb-10 sm:mb-12">
          <h2
            id="stack-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#171717]"
          >
            Tech stack
          </h2>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-[#171717] tracking-tight mb-3">
                {group.title}
              </h3>
              <ul className="flex flex-wrap gap-x-3 gap-y-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="inline-flex items-center gap-1.5 text-sm leading-6 text-[#525252]"
                  >
                    <span className="shrink-0 text-[#6B6B6B]">
                      {getSkillIcon(skill)}
                    </span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
