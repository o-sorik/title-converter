import type { ReactNode } from "react"
import Link from "next/link"
import type { GuideFaq } from "@/lib/guide-pages"
import { cn } from "@/lib/utils"

/** Shared building blocks of the pages under /guides, in the style of the converter guides. */

export const LINK_CLASS = "font-medium text-primary underline underline-offset-4 hover:text-foreground cursor-pointer"
const CARD_CLASS = "rounded-xl border bg-white/70 dark:bg-zinc-900/60"
const CODE_CLASS = "font-mono text-[0.85em] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded [overflow-wrap:anywhere]"

export function InlineLink({ href, children }: { href: string; children: ReactNode }) {
    return <Link href={href} className={LINK_CLASS}>{children}</Link>
}

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground cursor-pointer">
            {children}
        </a>
    )
}

export function H2({ id, children, grouping = false }: { id: string; children: ReactNode; grouping?: boolean }) {
    return <h2 id={id} className={cn("scroll-mt-24 text-2xl font-bold tracking-tight", grouping && "italic")}>{children}</h2>
}

export function H3({ children }: { children: ReactNode }) {
    return <h3 className="text-xl font-semibold tracking-tight pt-2">{children}</h3>
}

export function P({ children }: { children: ReactNode }) {
    return <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{children}</p>
}

export function Code({ children }: { children: ReactNode }) {
    return <code className={CODE_CLASS}>{children}</code>
}

/** A table that scrolls inside its own box on narrow screens, so the page never does. */
export function GuideTable({ label, head, rows }: { label: string; head: string[]; rows: { key: string; cells: ReactNode[] }[] }) {
    return (
        <div className="overflow-x-auto rounded-xl border" role="region" aria-label={label} tabIndex={0}>
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b bg-zinc-50 dark:bg-zinc-900">
                        {head.map((cell) => <th key={cell} scope="col" className="text-left p-3 font-semibold min-w-[130px]">{cell}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {rows.map(({ key, cells }) => (
                        <tr key={key} className="border-b last:border-b-0">
                            {cells.map((cell, index) => (
                                <td key={head[index]} className={cn("p-3 align-top [&_code]:whitespace-nowrap", index === 0 ? "font-medium" : "text-zinc-700 dark:text-zinc-300")}>
                                    {cell}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export function OnThisPage({ items }: { items: { id: string; label: string }[] }) {
    return (
        <nav aria-label="On this page" className={cn(CARD_CLASS, "p-4")}>
            <p className="text-sm font-medium text-foreground mb-2">On this page</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {items.map(({ id, label }) => (
                    <li key={id}>
                        <a href={`#${id}`} className="text-primary hover:underline underline-offset-4 cursor-pointer">{label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

/** The answer is plain text for structured data; its one linked phrase becomes a link on the page. */
function FaqAnswer({ faq }: { faq: GuideFaq }) {
    if (!faq.link) return <>{faq.answer}</>
    const [before, after] = faq.answer.split(faq.link.anchor)
    return (
        <>
            {before}
            <InlineLink href={faq.link.href}>{faq.link.anchor}</InlineLink>
            {after}
        </>
    )
}

export function FaqList({ faqs }: { faqs: GuideFaq[] }) {
    return (
        <div className="space-y-4">
            {faqs.map((faq, index) => (
                <details key={faq.question} className={cn(CARD_CLASS, "p-5")} open={index === 0}>
                    <summary className="cursor-pointer font-semibold text-foreground">{faq.question}</summary>
                    <p className="mt-3 text-zinc-700 dark:text-zinc-300"><FaqAnswer faq={faq} /></p>
                </details>
            ))}
        </div>
    )
}
