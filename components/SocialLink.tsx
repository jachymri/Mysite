import Link from "next/link";
import type { ReactNode } from "react";

type SocialLinkProps = {
  href: string;
  label: "YouTube" | "GitHub" | "Twitter";
};

const icons: Record<SocialLinkProps["label"], ReactNode> = {
  YouTube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21.6 7.2c-.2-.8-.8-1.4-1.6-1.6C18.6 5.2 12 5.2 12 5.2s-6.6 0-8 .4c-.8.2-1.4.8-1.6 1.6C2 8.6 2 12 2 12s0 3.4.4 4.8c.2.8.8 1.4 1.6 1.6 1.4.4 8 .4 8 .4s6.6 0 8-.4c.8-.2 1.4-.8 1.6-1.6.4-1.4.4-4.8.4-4.8s0-3.4-.4-4.8ZM10 14.8V9.2l5 2.8-5 2.8Z" />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.4-3.4-1.4-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 2.9.9.1-.7.4-1.1.7-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.8-.1-.3-.4-1.3.1-2.8 0 0 .8-.3 2.8 1.1.8-.2 1.6-.3 2.5-.3s1.7.1 2.5.3c1.9-1.3 2.8-1.1 2.8-1.1.5 1.5.2 2.5.1 2.8.6.7 1 1.7 1 2.8 0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 2v2.9c0 .3.2.6.7.5 4-1.4 6.8-5.2 6.8-9.7C22 6.6 17.5 2 12 2Z" />
    </svg>
  ),
  Twitter: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.4 10.6 22 2h-1.8l-6.6 7.5L8.3 2H2.2l8 11.4L2.2 22H4l7-7.7 5.6 7.7h6.1l-8.3-11.4Zm-2.5 2.7-.8-1.1L4.7 3.3h2.7l5.2 7.3.8 1.1 6.8 9.3h-2.7l-5.6-7.7Z" />
    </svg>
  ),
};

export function SocialLink({ href, label }: SocialLinkProps) {
  return (
    <Link href={href} className="social-link" aria-label={label}>
      {icons[label]}
      <span>{label}</span>
    </Link>
  );
}
