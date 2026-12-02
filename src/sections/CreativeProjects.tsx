import { creativeProjects } from "../data/projects";
import { creativeProjects as copy } from "../data/copy";
import { Reveal } from "../components/Reveal";
import { ProjectImage } from "../components/ProjectImage";
import { useLanguage } from "../lib/LanguageContext";

export function CreativeProjects() {
  const { pick } = useLanguage();

  return (
    <section id="creative-projects" className="section section-pink">
      <div className="container">
        <Reveal>
          <h2 className="section-title">{pick(copy.title)}</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="section-intro">{pick(copy.intro)}</p>
        </Reveal>

        <ul className="creative-grid">
          {creativeProjects.map((project, i) => (
            <Reveal key={project.name} delay={i * 0.05} as="li">
              <a
                className="creative-card"
                href={project.repo}
                target="_blank"
                rel="noreferrer"
              >
                <div className="creative-card-visual" aria-hidden="true">
                  <ProjectImage
                    src={project.image}
                    alt=""
                    className="creative-card-image"
                    fallback={<Initial name={project.name} />}
                  />
                </div>
                <div className="creative-card-body">
                  <span className="creative-card-kind">{project.stack.join(" · ")}</span>
                  <h3>{project.name}</h3>
                  <p>{pick(project.description)}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Initial({ name }: { name: string }) {
  return <span className="creative-card-initial">{name.charAt(0)}</span>;
}
