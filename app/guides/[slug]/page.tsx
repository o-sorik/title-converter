import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BlogBreadcrumbs } from "@/components/blog/breadcrumbs"
import { NamingConventionsGuide } from "@/components/guides/naming-conventions-guide"
import { PythonNamingConventionsGuide } from "@/components/guides/python-naming-conventions-guide"
import { ArticleJsonLd, BreadcrumbListJsonLd, FAQPageJsonLd } from "@/components/json-ld"
import { SiteFooter, SiteHeader } from "@/components/site-shell"
import { SITE_URL } from "@/lib/constants"
import { getGuideBreadcrumbs, getGuidePage, GUIDE_PAGES, guidePath } from "@/lib/guide-pages"

export const revalidate = 604800
export const dynamicParams = false

const GUIDE_BODIES: Record<string, () => React.JSX.Element> = {
    "naming-conventions-and-case-styles": NamingConventionsGuide,
    "python-naming-conventions": PythonNamingConventionsGuide,
}

type Props = {
    params: Promise<{ slug: string }>
}

export function generateStaticParams() {
    return GUIDE_PAGES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const guide = getGuidePage(slug)
    if (!guide) notFound()

    const { title, description } = guide
    const pageUrl = `${SITE_URL}${guidePath(slug)}`

    return {
        title,
        description,
        alternates: { canonical: pageUrl },
        openGraph: {
            title,
            description,
            type: "article",
            url: pageUrl,
            siteName: "Title Case Converter Online",
            locale: "en_US",
        },
        twitter: { card: "summary_large_image", title, description },
    }
}

export default async function GuideRoute({ params }: Props) {
    const { slug } = await params
    const guide = getGuidePage(slug)
    const Body = GUIDE_BODIES[slug]
    if (!guide || !Body) notFound()

    const pageUrl = `${SITE_URL}${guidePath(slug)}`
    const breadcrumbs = getGuideBreadcrumbs(guide)

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <BreadcrumbListJsonLd
                items={breadcrumbs.map(({ label, href }) => ({ name: label, item: href === "/" ? SITE_URL : `${SITE_URL}${href}` }))}
            />
            <ArticleJsonLd
                headline={guide.h1}
                description={guide.description}
                url={pageUrl}
                image={`${pageUrl}/opengraph-image`}
                dateModified={guide.updatedAt}
            />
            <FAQPageJsonLd faqs={guide.faqs} />

            <SiteHeader containerClassName="max-w-5xl" />

            <main id="main" className="container mx-auto py-10 px-4 sm:px-6 lg:px-8 max-w-4xl space-y-8">
                <header className="space-y-4">
                    <BlogBreadcrumbs items={breadcrumbs} />
                    <h1 className="text-4xl font-extrabold tracking-tight">{guide.h1}</h1>
                </header>
                <Body />
            </main>

            <SiteFooter containerClassName="max-w-5xl" />
        </div>
    )
}
