import { renderToStaticMarkup } from "react-dom/server"
import { describe, expect, test } from "vitest"

import GuideRoute, { dynamicParams, generateMetadata, generateStaticParams, revalidate } from "./page"
import { SITE_URL } from "@/lib/constants"
import { isConverterAnchor } from "@/lib/converter-anchors"
import { GUIDE_PAGES } from "@/lib/guide-pages"

const HUB = "naming-conventions-and-case-styles"
const PYTHON = "python-naming-conventions"

const params = (slug: string) => ({ params: Promise.resolve({ slug }) })

async function render(slug: string) {
  const html = renderToStaticMarkup(await GuideRoute(params(slug)))
  const main = html.match(/<main[\s\S]*<\/main>/)![0]
  const article = html.match(/<article[\s\S]*<\/article>/)![0]
  return { html, main, article }
}

const text = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"')

function headings(html: string) {
  return [...html.matchAll(/<h([1-4])[^>]*>(.*?)<\/h\1>/g)].map((match) => `${match[1]} ${text(match[2])}`)
}

const HEADINGS: Record<string, string[]> = {
  [HUB]: [
    "1 Naming Conventions and Case Styles in Code",
    "2 Five case styles compared",
    "3 camelCase",
    "3 PascalCase",
    "3 snake_case",
    "3 kebab-case",
    "3 SCREAMING_SNAKE_CASE",
    "2 Which case style each language uses",
    "3 Python",
    "3 JavaScript and TypeScript",
    "3 Java, Kotlin and C#",
    "3 Go, Rust and PHP",
    "2 camelCase vs snake_case: which one to use",
    "3 What readability studies found",
    "3 camelCase vs PascalCase",
    "3 snake_case vs kebab-case",
    "2 When a name moves between conventions",
    "2 How to keep one naming convention in a project",
    "2 Naming conventions outside code",
    "2 Questions about case styles",
  ],
  [PYTHON]: [
    "1 Python Naming Conventions (PEP 8)",
    "2 PEP 8 naming conventions by type of name",
    "3 Variables and functions",
    "3 Methods and arguments",
    "3 Classes and exceptions",
    "3 Constants and enum members",
    "3 Modules, packages and file names",
    "3 Type variables",
    "2 What underscores mean in Python names",
    "3 _name: internal use",
    "3 name_: avoiding a keyword",
    "3 __name: name mangling",
    "3 __name__: reserved for Python",
    "2 Names to avoid in Python",
    "2 Where PEP 8 naming rules bend",
    "3 Older code that uses mixedCase",
    "3 Acronyms in class names",
    "3 Classes with lowercase names",
    "3 Mathematical notation",
    "2 How to convert names to PEP 8 style",
    "2 How to check Python names automatically",
    "2 How Python differs from other languages",
    "2 Questions about Python naming conventions",
  ],
}

/** Anchor → target, each exactly once in the article body. */
const LINKS: Record<string, [string, string][]> = {
  [HUB]: [
    ["camelCase Converter", "/camel-case-converter"],
    ["PascalCase Converter", "/pascal-case-converter"],
    ["snake_case Converter", "/snake-case-converter"],
    ["kebab-case Converter", "/kebab-case-converter"],
    ["Python naming conventions", `/guides/${PYTHON}`],
    ["title case converter", "/"],
  ],
  [PYTHON]: [
    ["snake_case Converter", "/snake-case-converter"],
    ["PascalCase Converter", "/pascal-case-converter"],
    ["kebab-case Converter", "/kebab-case-converter"],
    ["camelCase Converter", "/camel-case-converter"],
    ["naming conventions in other languages", `/guides/${HUB}`],
    ["convert to title case", "/"],
  ],
}

test("only the registered guides are built", () => {
  expect(dynamicParams).toBe(false)
  expect(revalidate).toBe(604800)
  expect(generateStaticParams().map(({ slug }) => slug)).toEqual([HUB, PYTHON])
})

test("titles and descriptions follow the briefs", async () => {
  expect((await generateMetadata(params(HUB))).title).toBe("camelCase vs snake_case: Naming Conventions in Code")
  expect((await generateMetadata(params(PYTHON))).title).toBe("Python Naming Conventions: PEP 8 Rules and Examples")
  for (const { slug, title, description } of GUIDE_PAGES) {
    const metadata = await generateMetadata(params(slug))
    expect(metadata.description).toBe(description)
    expect(description.length).toBeLessThanOrEqual(160)
    expect(title.length).toBeLessThanOrEqual(65)
    expect(metadata.alternates?.canonical).toBe(`${SITE_URL}/guides/${slug}`)
    expect(metadata.openGraph).toMatchObject({ url: `${SITE_URL}/guides/${slug}`, type: "article" })
  }
})

describe.each([HUB, PYTHON])("%s", (slug) => {
  test("follows the approved heading vector", async () => {
    expect(headings((await render(slug)).main)).toEqual(HEADINGS[slug])
  })

  test("links to each page of the brief once, with the briefed anchor", async () => {
    const { article } = await render(slug)
    const links = [...article.matchAll(/<a [^>]*href="(\/[^"]*)"[^>]*>(.*?)<\/a>/g)].map((m) => [text(m[2]), m[1]])
    expect(links).toEqual(LINKS[slug])
    expect(isConverterAnchor(links.at(-1)![0])).toBe(true)
  })

  test("on-page anchors point to existing sections", async () => {
    const { article } = await render(slug)
    for (const [, id] of article.matchAll(/href="#([^"]+)"/g)) expect(article).toContain(`id="${id}"`)
  })

  test("structured data is valid and the FAQ in it is the FAQ on the page", async () => {
    const { html } = await render(slug)
    const data = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]))
    expect(data.map((item) => item["@type"])).toEqual(["BreadcrumbList", "Article", "FAQPage"])
    const visible = text(html)
    const questions = data[2].mainEntity
    expect(questions).toHaveLength(5)
    for (const { name, acceptedAnswer } of questions) {
      expect(visible).toContain(name)
      expect(visible).toContain(acceptedAnswer.text)
    }
  })

  test("uses en dashes only", async () => {
    expect((await render(slug)).html).not.toContain("—")
  })
})

test("the Python breadcrumb goes through the hub", async () => {
  const { html } = await render(PYTHON)
  const crumbs = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1]).itemListElement
  expect(crumbs.map((crumb: { item: string }) => crumb.item)).toEqual([
    SITE_URL,
    `${SITE_URL}/guides/${HUB}`,
    `${SITE_URL}/guides/${PYTHON}`,
  ])
})
