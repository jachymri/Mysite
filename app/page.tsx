import { Button } from "@/components/ui/Button";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";
import { SocialLink } from "@/components/SocialLink";

const featuredProjects = [
  {
    label: "Project visual 01",
    href: "/projects/project-one",
    src: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=80",
  },
  {
    label: "Project visual 02",
    href: "/projects/project-two",
    src: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1400&q=80",
  },
  {
    label: "Project visual 03",
    href: "/projects/project-three",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  },
];

const projects = [
  {
    category: "Identity",
    name: "Project One",
    href: "/projects/project-one",
    src: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Digital",
    name: "Project Two",
    href: "/projects/project-two",
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Editorial",
    name: "Project Three",
    href: "/projects/project-three",
    src: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Campaign",
    name: "Project Four",
    href: "/projects/project-four",
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  },
];

const socials = [
  { label: "YouTube" as const, href: "https://youtube.com" },
  { label: "GitHub" as const, href: "https://github.com" },
  { label: "Twitter" as const, href: "https://twitter.com" },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero">
          <Container className="hero__intro">
            <h1>Jachym Richtrmoc</h1>
            <Button href="mailto:hello@example.com">Contact</Button>
          </Container>
          <div className="hero__gallery" aria-label="Featured project visuals">
            {featuredProjects.map((project, index) => (
              <ImagePlaceholder
                key={project.href}
                href={project.href}
                label={project.label}
                src={project.src}
                priority={index === 0}
                fit="contain"
              />
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <Container>
            <SectionHeader title="Projects" />
          </Container>
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard key={project.href} {...project} />
            ))}
          </div>
        </section>

        <section id="contact" className="section section--last">
          <Container className="contact-grid">
            <SectionHeader title="Contact" />
            <div className="contact-copy">
              <p>
                Placeholder paragraph about Jachym, current practice, selected collaborations, and project availability.
              </p>
              <a href="mailto:hello@example.com" className="text-link">
                hello@example.com
              </a>
              <div className="socials" aria-label="Social media links">
                {socials.map((social) => (
                  <SocialLink key={social.href} {...social} />
                ))}
              </div>
            </div>
          </Container>
        </section>
      </main>
    </>
  );
}
