import type { NavItem } from "@/types/nav"
import { USER } from "@/features/portfolio/data/user"

export const SITE_INFO = {
  name: USER.displayName,
  url: process.env.NEXT_PUBLIC_APP_URL || "https://portfolio-vercel-divyal-s.vercel.app",
  ogImage: USER.ogImage,
  description: USER.bio,
  keywords: USER.keywords,
}

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
}

export const MAIN_NAV: NavItem[] = [
  {
    title: "Components",
    href: "/components",
  },
  {
    title: "Blocks",
    href: "/blocks",
  },
  {
    title: "Blog",
    href: "/blog",
  },
  {
    title: "Sponsors",
    href: "/sponsors",
  },
]

export const MOBILE_NAV: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  ...MAIN_NAV,
]

export const X_HANDLE = "@divyal27"
export const GITHUB_USERNAME = "divyal27"
export const SOURCE_CODE_GITHUB_REPO = "divyal27/portfolio-vercel"
export const SOURCE_CODE_GITHUB_URL = "https://github.com/divyal27/portfolio-vercel"

export const RESUME_URL = "" // Add your resume PDF URL here (Google Drive, Dropbox, etc.)

export const SPONSORSHIP_URL = ""

export const UTM_PARAMS = {
  utm_source: "portfolio",
}
