export const siteConfig = {
  name: "Hamza Khaja",
  subtitle: "Stills & Motion",
  tagline: "Cinema-framed photography, visual essays, and short films.",
  description:
    "Personal photography and filmmaking showcase by Hamza Khaja — exploring landscapes, nature, architecture, and quiet portraits through a cinematic lens.",
  location: "Toronto, Canada",
  youtubeChannel: "https://www.youtube.com/@hamstertypes",
  nav: [
    { label: "Screening Room", href: "/" },
    { label: "Stories", href: "/stories" },
    { label: "Reels", href: "/reels" },
    { label: "Contact", href: "/contact" },
  ],
  categories: ["All", "Landscape", "Nature", "Architecture", "Portraits"] as const,
};
