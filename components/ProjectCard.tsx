import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

type ProjectCardProps = {
  category: string;
  name: string;
  href: string;
  src: string;
};

export function ProjectCard({ category, name, href, src }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link href={href} className="project-card__media" aria-label={`Open ${name}`}>
        <Image
          className="project-card__img"
          src={src}
          alt={`${name} preview`}
          width={1000}
          height={750}
          unoptimized
        />
      </Link>
      <div className="project-card__meta">
        <p className="eyebrow">{category}</p>
        <h3>{name}</h3>
        <Button href={href} variant="inverse" className="project-card__button">
          Read more
        </Button>
      </div>
    </article>
  );
}
