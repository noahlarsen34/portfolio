import Image from "next/image";

const screenshots: Record<string, { src: string; alt: string; position?: string; fit?: "cover" | "contain" }> = {
  "lia-management-platform": {
    src: "/projects/lia-dashboard-sanitized.png",
    alt: "Privacy-safe Latinos in Action school management dashboard",
    position: "center top",
    fit: "contain",
  },
  "gala-registration": {
    src: "/projects/gala-dashboard.png",
    alt: "Latinos in Action Utah Gala attendance dashboard",
    position: "center top",
  },
  "srca-intex": {
    src: "/projects/srca-homepage.png",
    alt: "Solomon Rise and Care public website homepage",
    position: "center top",
  },
  "youtube-creator-review": {
    src: "/projects/rate-my-creator.png",
    alt: "Rate My Creator application homepage",
    position: "center top",
  },
};

export function ProjectVisual({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const screenshot = screenshots[slug];

  if (!screenshot) return null;

  const aspectRatio = compact ? "aspect-[4/3]" : slug === "lia-management-platform" ? "aspect-[26/15]" : "aspect-[16/10]";

  return <div className={`project-art relative w-full overflow-hidden bg-[#e8e7e2] ${aspectRatio}`}>
    <Image
      src={screenshot.src}
      alt={screenshot.alt}
      fill
      className={`${screenshot.fit === "contain" ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.015]`}
      style={{ objectPosition: screenshot.position }}
      sizes="(min-width: 768px) 62vw, 100vw"
    />
  </div>;
}
