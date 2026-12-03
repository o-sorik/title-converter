import type { ReactNode } from "react"
import Link from "next/link"
import {
    UPPER_CONSTANT_STEPS,
    UPPER_EXAMPLES,
    UPPER_FAQS,
    UPPER_LOCALE_RULES,
    UPPER_ONE_WAY,
    UPPER_SOURCES,
    UPPER_STEPS,
    type UpperExample,
    type UpperFaq,
} from "@/lib/upper-case-content"
import { cn } from "@/lib/utils"

const LINK_CLASS = "font-medium text-primary underline underline-offset-4 hover:text-foreground cursor-pointer"
const CARD_CLASS = "rounded-xl border bg-white/70 dark:bg-zinc-900/60"
const CODE_CLASS = "font-mono text-[0.85em] bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded [overflow-wrap:anywhere]"

function InlineLink({ href, children }: { href: string; children: ReactNode }) {
    return <Link href={href} className={LINK_CLASS}>{children}</Link>
}

function SourceLink({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground cursor-pointer">
            {children}
        </a>
    )
}

function H2({ id, children }: { id: string; children: ReactNode }) {
    return <h2 id={id} className="scroll-mt-24 text-2xl font-bold tracking-tight">{children}</h2>
}

function H3({ children }: { children: ReactNode }) {
    return <h3 className="text-xl font-semibold tracking-tight pt-2">{children}</h3>
}

function P({ children }: { children: ReactNode }) {
    return <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{children}</p>
}

function Code({ children, lang }: { children: ReactNode; lang?: string }) {
    return <code className={CODE_CLASS} lang={lang}>{children}</code>
}

/** "input becomes output" inside a sentence, both taken from the tested examples. */
function Pair({ example, lang }: { example: UpperExample; lang?: string }) {
    return (
        <>
            <Code lang={lang}>{example.input}</Code> becomes <Code lang={lang}>{example.output}</Code>
        </>
    )
}

function Example({ example }: { example: UpperExample }) {
    return (
        <p className="text-sm text-muted-foreground">
            <code className={CODE_CLASS}>{example.input}</code>
            <span aria-hidden="true"> → </span>
            <span className="sr-only"> becomes </span>
            <code className={cn(CODE_CLASS, "text-foreground")}>{example.output}</code>
        </p>
    )
}

/** The answer is plain text for structured data; its one linked phrase becomes a link on the page. */
function FaqAnswer({ faq }: { faq: UpperFaq }) {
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

export function UpperCaseGuide() {
    const { names, namesOutput, sharpS } = UPPER_ONE_WAY
    return (
        <article className="w-full max-w-4xl mx-auto space-y-12">
            {/* A1i – intro */}
            <div className="space-y-4">
                <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Uppercase, or all caps, turns every letter into a capital: <Pair example={UPPER_EXAMPLES.phrase} />.
                    Digits, punctuation, emoji and line breaks stay as they were, and your original text stays in the input
                    box.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                    In most text only the case changes, but in German, Turkish and Greek{" "}
                    <a href="#languages" className={LINK_CLASS}>a few letters change more than the case</a>.
                </p>
            </div>

            {/* A2–A7 – root listing */}
            <section className="space-y-4">
                <H2 id="what-changes">What changes when text goes to uppercase</H2>
                <P>Five things happen when text goes to uppercase:</P>
                <ol className="list-decimal pl-6 space-y-2 text-zinc-700 dark:text-zinc-300">
                    {UPPER_STEPS.map(({ change, why, source }) => (
                        <li key={change}>
                            <span className="font-medium text-foreground">{change}</span> {why}
                            {source ? (
                                <> (<SourceLink href={source.href}>{source.label}</SourceLink>).</>
                            ) : null}
                        </li>
                    ))}
                </ol>
                <div className="space-y-2">
                    <Example example={UPPER_EXAMPLES.brand} />
                    <Example example={UPPER_EXAMPLES.german} />
                    <Example example={UPPER_EXAMPLES.emoji} />
                </div>
            </section>

            {/* A8–A11 – the attribute the other converters skip: languages with their own rules */}
            <section className="space-y-4">
                <H2 id="languages">Languages with their own uppercase rules</H2>
                <P>
                    The converter uses one mapping for every language, the default one in Unicode. A few languages write
                    capitals differently: for German the result is right, for Turkish and Greek it needs a fix by hand.
                </P>

                <H3>German: ß becomes SS, or capital ẞ</H3>
                <P>
                    <Pair example={UPPER_EXAMPLES.sharpS} lang="de" />, both in the Unicode casing data (
                    <SourceLink href={UPPER_SOURCES.unicodeSpecialCasing}>Unicode</SourceLink>) and in German spelling rules,
                    which write capitals with SS. Since the 2016 changes the rules also allow the capital ẞ: &ldquo;Straße
                    – STRASSE – STRAẞE&rdquo; (<SourceLink href={UPPER_SOURCES.rechtschreibrat}>Rat für deutsche
                    Rechtschreibung</SourceLink>). The converter gives <Code lang="de">STRASSE</Code>, which is correct. Going
                    back does not restore the ß: lowercase gives <Code lang="de">{sharpS.lowerAgain}</Code>.
                </P>

                <H3>Turkish and Azerbaijani: i becomes İ</H3>
                <P>
                    Turkish and Azerbaijani have &ldquo;two kinds of i, with and without the dot&rdquo;: i pairs with İ, and ı
                    with I (<SourceLink href={UPPER_SOURCES.mdnTextTransform}>MDN</SourceLink>). The converter does not know
                    the language of your text, so <Pair example={UPPER_EXAMPLES.turkish} lang="tr" />, while Turkish needs{" "}
                    <Code lang="tr">{UPPER_LOCALE_RULES.turkish.output}</Code>. Put the dots back by hand, or in code call{" "}
                    <Code>toLocaleUpperCase(&quot;tr&quot;)</Code>, which gives{" "}
                    <Code lang="tr">{UPPER_LOCALE_RULES.turkish.output}</Code> (
                    <SourceLink href={UPPER_SOURCES.mdnToLocaleUpperCase}>MDN</SourceLink>).
                </P>

                <H3>Greek: accents drop in all caps</H3>
                <P>
                    In Greek, &ldquo;vowels lose their accent when the whole word is in uppercase&rdquo;, except for the
                    disjunctive eta ή (<SourceLink href={UPPER_SOURCES.mdnTextTransform}>MDN</SourceLink>). The converter
                    keeps the accents: <Pair example={UPPER_EXAMPLES.greek} lang="el" />, where Greek writes{" "}
                    <Code lang="el">{UPPER_LOCALE_RULES.greek.output}</Code>. Remove the accents by hand, or in code use{" "}
                    <Code>toLocaleUpperCase(&quot;el&quot;)</Code>.
                </P>
            </section>

            {/* A12 – honest limit and the way back */}
            <section className="space-y-4">
                <H2 id="cannot-be-undone">Why uppercase cannot be undone exactly</H2>
                <P>
                    Uppercase is a one-way trip. <Code>{names[0]}</Code> becomes <Code>{namesOutput[0]}</Code>,{" "}
                    <Code>{names[1]}</Code> becomes <Code>{namesOutput[1]}</Code>, and <Code>{names[2]}</Code> and{" "}
                    <Code>{names[3]}</Code> both become <Code>{namesOutput[2]}</Code>: nothing in the result says which
                    letters were capitals before.
                    The German <Code lang="de">{sharpS.input}</Code> becomes <Code lang="de">{sharpS.upper}</Code> and then{" "}
                    <Code lang="de">{sharpS.lowerAgain}</Code>. Your original stays in the input box while the page is open.
                </P>
                <P>
                    If all you have is text typed with caps lock on, the{" "}
                    <InlineLink href="/sentence-case-converter">Sentence Case Converter</InlineLink> brings back normal
                    sentences and keeps acronyms it knows, and the{" "}
                    <InlineLink href="/lower-case-converter">lowercase converter</InlineLink> makes every letter small. Names
                    of people and brands come back in lowercase in both, so fix them by hand.
                </P>
            </section>

            {/* A13–A16 – use cases */}
            <section className="space-y-4">
                <H2 id="where-used">Where all caps is used</H2>
                <P>All caps works where the text is short and has to stand out.</P>

                <H3>Headings, buttons and labels on the web</H3>
                <P>
                    On a website, style the text with CSS <Code>text-transform: uppercase</Code> (
                    <SourceLink href={UPPER_SOURCES.mdnTextTransform}>MDN</SourceLink>). The HTML keeps the normal text, and
                    the browser applies the rules of Turkish or Greek when the page sets its <Code>lang</Code> attribute. Use
                    the converter when you need the capitals in the text itself, in a document or a field without CSS. In
                    JavaScript the same job is done by <Code>toUpperCase()</Code> (
                    <SourceLink href={UPPER_SOURCES.mdnToUpperCase}>MDN</SourceLink>), the method this converter runs, and by{" "}
                    <Code>toLocaleUpperCase()</Code> when the language matters.
                </P>

                <H3>Spreadsheets: the UPPER function</H3>
                <P>
                    Excel and Google Sheets both convert a cell with <Code>=UPPER(A2)</Code> (
                    <SourceLink href={UPPER_SOURCES.excelUpper}>Microsoft</SourceLink>,{" "}
                    <SourceLink href={UPPER_SOURCES.sheetsUpper}>Google</SourceLink>). Use the converter for text that is not
                    in a spreadsheet yet.
                </P>

                <H3>Constants and codes</H3>
                <P>
                    Constants in code, like <Code>{UPPER_CONSTANT_STEPS.upper}</Code>, are snake_case in capitals. Make them
                    in two steps: the <InlineLink href="/snake-case-converter">snake_case Converter</InlineLink> turns{" "}
                    <Code>{UPPER_CONSTANT_STEPS.phrase}</Code> into <Code>{UPPER_CONSTANT_STEPS.snake}</Code>, and uppercase
                    makes it <Code>{UPPER_CONSTANT_STEPS.upper}</Code>. Product codes and acronyms such as <Code>SKU</Code>{" "}
                    or <Code>ISO</Code> are written in capitals anyway.
                </P>
            </section>

            {/* A17 – where all caps works against you */}
            <section className="space-y-4">
                <H2 id="when-not">When all caps works against you</H2>
                <P>
                    In messages, capitals have read as shouting for decades: netiquette guidelines from 1995 say
                    &ldquo;UPPER CASE LOOKS AS IF YOU&apos;RE SHOUTING&rdquo; (
                    <SourceLink href={UPPER_SOURCES.rfc1855}>RFC 1855</SourceLink>). Long text in capitals is also harder
                    to read: MDN warns that large sections in uppercase &ldquo;may be difficult for people with cognitive
                    concerns such as Dyslexia to read&rdquo; (<SourceLink href={UPPER_SOURCES.mdnTextTransform}>MDN</SourceLink>).
                    Keep all caps for a few words, not for paragraphs.
                </P>
            </section>

            {/* A18 – supplementary */}
            <section className="space-y-5 border-t pt-10">
                <H2 id="faq">Questions about uppercase</H2>
                <div className="space-y-4">
                    {UPPER_FAQS.map((faq, index) => (
                        <details key={faq.question} className={cn(CARD_CLASS, "p-5")} open={index === 0}>
                            <summary className="cursor-pointer font-semibold text-foreground">{faq.question}</summary>
                            <p className="mt-3 text-zinc-700 dark:text-zinc-300"><FaqAnswer faq={faq} /></p>
                        </details>
                    ))}
                </div>
            </section>
        </article>
    )
}
