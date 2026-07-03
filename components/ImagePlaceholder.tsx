import Image from "next/image";
import Link from "next/link";

type ImagePlaceholderProps = {
  href?: string;
  label: string;
  src?: string;
  seed?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  fit?: "cover" | "contain";
};

export function ImagePlaceholder({
  href,
  label,
  src,
  seed,
  width = 1200,
  height = 1500,
  priority = false,
  fit = "cover",
}: ImagePlaceholderProps) {
  const imageSrc =
    src ?? `https://picsum.photos/seed/${seed ?? label}/${width}/${height}`;

  const image = (
    <Image
      className={`image-placeholder__img image-placeholder__img--${fit}`}
      src={imageSrc}
      alt={label}
      width={width}
      height={height}
      priority={priority}
      unoptimized
    />
  );

  if (href) {
    return (
      <Link href={href} className="image-placeholder" aria-label={label}>
        {image}
      </Link>
    );
  }

  return <div className="image-placeholder">{image}</div>;
}
