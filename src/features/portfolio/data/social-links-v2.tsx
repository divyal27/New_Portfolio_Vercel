import { Icons } from "@/components/icons"
import type { SocialLink } from "@/features/portfolio/types/social-links-v2"

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "github",
    icon: <Icons.github />,
    title: "GitHub",
    handle: "divyal27",
    href: "https://github.com/divyal27",
  },
  {
    name: "linkedin",
    icon: <Icons.linkedin />,
    title: "LinkedIn",
    handle: "divyal-padalkar2704",
    href: "https://linkedin.com/in/divyal-padalkar2704",
  },
]

export function getSocialLinkByName(name: string) {
  return SOCIAL_LINKS.find((link) => link.name === name)
}
