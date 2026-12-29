import { SITE_URL } from "@/lib/constants"

interface WebApplicationProps {
    name: string
    description: string
    url: string
    /** Profiles of the same entity elsewhere (e.g. the YouTube channel). */
    sameAs?: string[]
}

interface VideoObjectProps {
    name: string
    description: string
    thumbnailUrl: string
    uploadDate: string
    duration: string
    embedUrl: string
    url: string
}

interface FAQItem {
    question: string
    answer: string
}

interface FAQPageProps {
    faqs: FAQItem[]
}

interface BlogPostingProps {
    headline: string
    description: string
    url: string
    image: string
    author: string
    authorRole?: string
    authorBio?: string
    dateModified: string
    section?: string
}

interface ArticleProps {
    headline: string
    description: string
    url: string
    image: string
    dateModified: string
}

interface BreadcrumbItem {
    name: string
    item: string
}

interface BreadcrumbListProps {
    items: BreadcrumbItem[]
}

// WebApplication schema for tool pages
export function WebApplicationJsonLd({ name, description, url, sameAs }: WebApplicationProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        "name": name,
        "description": description,
        "url": url,
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Any",
        "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD"
        },
        "browserRequirements": "Requires JavaScript. Requires HTML5.",
        "softwareVersion": "1.0",
        "creator": {
            "@type": "Organization",
            "name": "Antigravity"
        },
        ...(sameAs && sameAs.length ? { "sameAs": sameAs } : {}),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

// VideoObject schema for an embedded video
export function VideoObjectJsonLd({ name, description, thumbnailUrl, uploadDate, duration, embedUrl, url }: VideoObjectProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "name": name,
        "description": description,
        "thumbnailUrl": [thumbnailUrl],
        "uploadDate": uploadDate,
        "duration": duration,
        "embedUrl": embedUrl,
        "url": url,
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

// FAQ Page schema for rich snippets
export function FAQPageJsonLd({ faqs }: FAQPageProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

// HowTo schema for converter pages
export function HowToJsonLd({
    name,
    description,
    steps
}: {
    name: string
    description: string
    steps: { name: string; text: string }[]
}) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": name,
        "description": description,
        "step": steps.map((step, index) => ({
            "@type": "HowToStep",
            "position": index + 1,
            "name": step.name,
            "text": step.text
        }))
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

// BlogPosting schema for article pages
export function BlogPostingJsonLd({
    headline,
    description,
    url,
    image,
    author,
    authorRole,
    authorBio,
    dateModified,
    section,
}: BlogPostingProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": headline,
        "description": description,
        "url": url,
        "image": [image],
        "author": {
            "@type": "Person",
            "name": author,
            ...(authorRole && { "jobTitle": authorRole }),
            ...(authorBio && { "description": authorBio }),
        },
        "publisher": {
            "@type": "Organization",
            "name": "TitleCase",
        },
        "dateModified": dateModified,
        "datePublished": dateModified,
        "articleSection": section ?? "Writing Guides",
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url,
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

// Article schema for the reference guides under /guides
export function ArticleJsonLd({ headline, description, url, image, dateModified }: ArticleProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": headline,
        "description": description,
        "url": url,
        "image": [image],
        "author": {
            "@type": "Organization",
            "name": "TitleCase",
            "url": SITE_URL,
        },
        "publisher": {
            "@type": "Organization",
            "name": "TitleCase",
        },
        "dateModified": dateModified,
        "datePublished": dateModified,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url,
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}

// BreadcrumbList schema for blog and category pages
export function BreadcrumbListJsonLd({ items }: BreadcrumbListProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((crumb, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": crumb.name,
            "item": crumb.item,
        })),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}
