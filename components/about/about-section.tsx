import { Icon } from "../shared/icon";
import { SectionTitle } from "../shared/section-title";
import { AboutStatement } from "./about-statement";
import { CodeSketches } from "./code-sketches";

export function AboutSection() {
  return (
    <section className="about wrap" id="about" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="section-label" data-text-reveal="copy">About me</p>
        <SectionTitle id="about-title" lines={[{ text: "Securing systems" }, { text: "from ", accent: "within." }]} />
        <div className="about-story">
          <AboutStatement text="I identify vulnerabilities, build security tools, develop web applications, and explore ways to make digital systems more secure." />
          <CodeSketches />
        </div>
        <a className="inline-link" href="#work">See what I’ve built <Icon name="down" /></a>
      </div>
    </section>
  );
}
