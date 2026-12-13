import type { CSSProperties } from "react";
import { experience } from "../../content/portfolio";
import { experiencePath, experiencePathSize, experienceWaypoints } from "./experience-path";
import { SectionTitle } from "../shared/section-title";

const { width, height } = experiencePathSize;
const route = experiencePath(width, height);

const skillIcons = {
  "Proxmox VE": { color: "#c45a11", art: <><rect x="3" y="4" width="18" height="6" rx="1.5" /><rect x="3" y="14" width="18" height="6" rx="1.5" /><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none" /><circle cx="7" cy="17" r="1" fill="currentColor" stroke="none" /></> },
  VAPT: { color: "#b3242e", art: <><path d="M12 3 4 6.5v5.2c0 4.8 3.4 8.7 8 10 4.6-1.3 8-5.2 8-10V6.5L12 3Z" /><path d="m9.5 12.2 1.8 1.8 3.5-3.8" /></> },
  Linux: { color: "#172330", art: <><path d="M4 6h16v12H4z" /><path d="m8 10 2.5 2L8 14m4 0h4" /></> },
  "Burp Suite": { color: "#d15b15", art: <><path d="M12 3v18M7 7l5-4 5 4M7 17l5 4 5-4M6 12h12" /></> },
  Nmap: { color: "#2268ad", art: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><path d="M12 12 18.5 5.5" /></> },
  OWASP: { color: "#64508a", art: <><path d="M12 3a9 9 0 1 0 9 9" /><path d="M12 7v5l3 3" /><circle cx="18" cy="6" r="2.2" /></> },
  "Network Security": { color: "#087e72", art: <><circle cx="12" cy="5" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="18" r="2.2" /><path d="M12 7.2V12m0 0-4.8 4.2M12 12l4.8 4.2" /></> },
  Python: { color: "#296b99", art: <><path fill="currentColor" stroke="none" d="M12 2c-3.8 0-4.8 1-4.8 3.3v2.1h5v1H5.1C3 8.4 2 10 2 12.1s1 3.6 3.2 3.6h1.6v-2.4c0-1.8 1.4-3.1 3.3-3.1h4.3c1.6 0 2.5-.9 2.5-2.5V5.3C16.9 3 15.8 2 12 2Zm-2.4 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" /><path fill="#c68b13" stroke="none" d="M12 22c3.8 0 4.8-1 4.8-3.3v-2.1h-5v-1h7.1c2.1 0 3.1-1.6 3.1-3.7s-1-3.6-3.2-3.6h-1.6v2.4c0 1.8-1.4 3.1-3.3 3.1H9.6c-1.6 0-2.5.9-2.5 2.5v2.4C7.1 21 8.2 22 12 22Zm2.4-2.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" /></> },
};

export function ExperienceRoute() {
  return (
    <section className="experience wrap" id="experience" aria-labelledby="experience-title">
      <header>
        <p className="section-label" data-text-reveal="copy">Work &amp; study</p>
        <SectionTitle id="experience-title" lines={[{ text: "Experience", accent: "." }]} />
      </header>

      <div className="experience-map">
        <svg className="experience-map-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true" fill="none">
          <defs>
            <mask id="experience-route-mask">
              <path className="experience-route-reveal" d={route} />
            </mask>
            <clipPath id="experience-mobile-clip">
              <rect className="experience-mobile-reveal" />
            </clipPath>
          </defs>
          <path className="experience-track" d={route} vectorEffect="non-scaling-stroke" />
          <path className="experience-trace" d={route} vectorEffect="non-scaling-stroke" mask="url(#experience-route-mask)" />
        </svg>
        <div className="experience-plane" aria-hidden="true">
          <svg viewBox="0 0 32 32" strokeLinecap="round" strokeLinejoin="round">
            <path fill="#fffdf3" d="M29 14.2a2 2 0 0 1 0 3.6l-8 .5-7 11.2h-3l3.8-11-7-.4-3.3 4.4H2l1.8-6.5L2 9.5h2.5l3.3 4.4 7-.4-3.8-11h3l7 11.2Z" />
            <path fill="none" d="M26.3 15.3v1.4" />
          </svg>
        </div>

        <ol className="experience-stops">
          {experience.map(({ period, title, place, detail, skills }, index) => (
            <li
              className="experience-stop"
              data-flight-stop
              key={title}
              style={{ "--stop-offset": 1 - experienceWaypoints[index].x / width } as CSSProperties}
            >
              <span className="experience-waypoint" aria-hidden="true" />
              <article className="experience-entry">
                <p className="experience-period">{period}</p>
                <h3 aria-label={title}>
                  {title.split(" ").map((word, wordIndex) => (
                    <span className="experience-word" aria-hidden="true" key={wordIndex}>
                      <span style={{ "--word-index": wordIndex } as CSSProperties}>{word}{" "}</span>
                    </span>
                  ))}
                </h3>
                <p className="experience-place">{place}</p>
                <p className="experience-detail">{detail}</p>
                <ul className="experience-skills" aria-label="Skills">
                  {skills.map((name, skillIndex) => (
                    <li key={name} style={{ "--skill-index": skillIndex } as CSSProperties}>
                      <span className="experience-skill">
                        <svg style={{ color: skillIcons[name].color }} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          {skillIcons[name].art}
                        </svg>
                        <span>{name}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
