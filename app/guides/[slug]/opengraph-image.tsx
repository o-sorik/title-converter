import { ImageResponse } from "next/og"
import { ogImageLayout } from "@/lib/og-image-layout"
import { getGuidePage, GUIDE_PAGES } from "@/lib/guide-pages"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export function generateStaticParams() {
    return GUIDE_PAGES.map(({ slug }) => ({ slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params

    return new ImageResponse(
        ogImageLayout({ title: getGuidePage(slug)?.h1 ?? "Guide" }),
        { ...size },
    )
}
