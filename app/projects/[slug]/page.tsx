import { Button } from "@/components/ui/Button";
import { Container } from "@/components/Container";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { SectionHeader } from "@/components/SectionHeader";
import { SiteHeader } from "@/components/SiteHeader";

const projects = ["project-one", "project-two", "project-three", "project-four"];

const projectImages: Record<string, string> = {
  "project-one":
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=80",
  "project-two":
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80",
  "project-three":
    "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1600&q=80",
  "project-four":
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80",
};

export function generateStaticParams() {
  return projects.map((slug) => ({ slug }));
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const title = slug
    .split("-")
    .map((word) => word[0]?.toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <>
      <SiteHeader />
      <main>
        <Container className="project-detail">
          <Button href="/#projects">Back to projects</Button>
          <SectionHeader eyebrow="Project" title={title} />
          <ImagePlaceholder
            label={`${title} placeholder visual`}
            src={
              projectImages[slug] ??
              "https://images.unsplash.com/photo-1493612276216-ee3925520721?auto=format&fit=crop&w=1600&q=80"
            }
            width={1600}
            height={900}
            priority
          />
          <div className="project-detail__copy">
            <p>
              Placeholder project page text. Add challenge, role, process, output, credits, and final imagery here later.
            </p>
            <p>
              Placeholder detail paragraph for design decisions, grid systems, production notes, and measured impact.
            </p>
          </div>
        </Container>
      </main>
    </>
  );
}
