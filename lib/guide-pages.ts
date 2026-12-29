import { NAMING_FAQS } from "./naming-conventions-content"
import { PYTHON_FAQS } from "./python-naming-content"

/**
 * Registry of the pages under /guides. The route, the sitemap and llms.txt all
 * read it, so a guide added here is listed everywhere.
 */

export interface GuideFaq {
  question: string
  /** Plain text: the same string feeds the FAQPage structured data. */
  answer: string
  /** A phrase of `answer` the page renders as a link. It must occur in the answer exactly once. */
  link?: { anchor: string; href: string }
}

export interface GuidePage {
  slug: string
  title: string
  description: string
  h1: string
  /** Short name for breadcrumbs. */
  shortName: string
  /** Slug of the hub this guide belongs to; the breadcrumb goes through it. */
  parent?: string
  /** ISO date. Set it to the release day when the page changes. */
  updatedAt: string
  faqs: GuideFaq[]
}

export const GUIDE_PAGES: GuidePage[] = [
  {
    slug: "naming-conventions-and-case-styles",
    title: "camelCase vs snake_case: Naming Conventions in Code",
    description:
      "Compare camelCase, PascalCase, snake_case, kebab-case and SCREAMING_SNAKE_CASE, and see which one Python, JavaScript, Java, C#, Go and Rust use.",
    h1: "Naming Conventions and Case Styles in Code",
    shortName: "Naming conventions",
    updatedAt: "2026-12-29",
    faqs: NAMING_FAQS,
  },
  {
    slug: "python-naming-conventions",
    title: "Python Naming Conventions: PEP 8 Rules and Examples",
    description:
      "PEP 8 naming rules for Python variables, functions, classes, constants, modules and files, what underscores mean, and where the rules bend.",
    h1: "Python Naming Conventions (PEP 8)",
    shortName: "Python",
    parent: "naming-conventions-and-case-styles",
    updatedAt: "2026-12-29",
    faqs: PYTHON_FAQS,
  },
]

export function getGuidePage(slug: string): GuidePage | undefined {
  return GUIDE_PAGES.find((guide) => guide.slug === slug)
}

export function guidePath(slug: string): string {
  return `/guides/${slug}`
}

/** Home → hub → guide. There is no /guides index yet, so it is not a step. */
export function getGuideBreadcrumbs(guide: GuidePage): { label: string; href: string }[] {
  const parent = guide.parent ? getGuidePage(guide.parent) : undefined
  return [
    { label: "Home", href: "/" },
    ...(parent ? [{ label: parent.shortName, href: guidePath(parent.slug) }] : []),
    { label: guide.shortName, href: guidePath(guide.slug) },
  ]
}
