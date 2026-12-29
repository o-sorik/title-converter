import type { ReactNode } from "react"
import Link from "next/link"
import {
    PASCAL_EXAMPLES,
    PASCAL_FAQS,
    PASCAL_NEIGHBOURS,
    PASCAL_SOURCES,
    PASCAL_STEPS,
    type PascalExample,
    type PascalFaq,
} from "@/lib/pascal-case-content"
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

function H2({ id, children, grouping = false }: { id: string; children: ReactNode; grouping?: boolean }) {
    return <h2 id={id} className={cn("scroll-mt-24 text-2xl font-bold tracking-tight", grouping && "italic")}>{children}</h2>
}

function H3({ children }: { children: ReactNode }) {
    return <h3 className="text-xl font-semibold tracking-tight pt-2">{children}</h3>
}

function P({ children }: { children: ReactNode }) {
    return <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{children}</p>
}

function Code({ children }: { children: ReactNode }) {
    return <code className={CODE_CLASS}>{children}</code>
}

/** "input becomes output" inside a sentence, both taken from the tested examples. */
function Pair({ example }: { example: PascalExample }) {
    return (
        <>
            <Code>{example.input}</Code> becomes <Code>{example.output}</Code>
        </>
    )
}

function Example({ example }: { example: PascalExample }) {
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
function FaqAnswer({ faq }: { faq: PascalFaq }) {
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

export function PascalCaseGuide() {
    return (
        <article className="w-full max-w-4xl mx-auto space-y-12">
            {/* A1i – intro */}
            <div className="space-y-4">
                <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    PascalCase joins words without spaces and starts every word with a capital, the first one too, as in{" "}
                    <Code>{PASCAL_EXAMPLES.phrase.output}</Code>. MDN calls it &ldquo;upper camel case or Pascal case&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.mdnCamel}>MDN</SourceLink>). The converter reads camelCase, snake_case
                    and kebab-case as well as plain text, and <Pair example={PASCAL_EXAMPLES.acronym} />.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                    Languages disagree on how an acronym looks inside a type name more than anywhere else, so check{" "}
                    <a href="#acronyms" className={LINK_CLASS}>how PascalCase treats acronyms</a> in yours.
                </p>
            </div>

            {/* A2–A11 – root listing */}
            <section className="space-y-4">
                <H2 id="how-it-converts">How the converter turns text into PascalCase</H2>
                <P>Nine things happen when text becomes PascalCase:</P>
                <ol className="list-decimal pl-6 space-y-2 text-zinc-700 dark:text-zinc-300">
                    {PASCAL_STEPS.map(({ change, why, source }) => (
                        <li key={change}>
                            <span className="font-medium text-foreground">{change}</span> {why}
                            {source ? (
                                <> (<SourceLink href={source.href}>{source.label}</SourceLink>).</>
                            ) : null}
                        </li>
                    ))}
                </ol>
                <div className="space-y-2">
                    <Example example={PASCAL_EXAMPLES.acronymInside} />
                    <Example example={PASCAL_EXAMPLES.snake} />
                    <Example example={PASCAL_EXAMPLES.mixed} />
                </div>
            </section>

            {/* A12–A15 – the attribute where languages disagree the most: acronyms */}
            <section className="space-y-4">
                <H2 id="acronyms">How PascalCase treats acronyms</H2>
                <P>
                    In a type name the style guides contradict each other outright: the same <Code>HTTPServerError</Code> is
                    right in one guide and wrong in another. The converter follows one practice, the one Google and Rust
                    share, and the guides that disagree with it are listed below.
                </P>

                <H3>Google and Rust style: HttpServer and Uuid</H3>
                <P>
                    Google&apos;s Java guide writes class names in UpperCamelCase and turns &ldquo;XML HTTP request&rdquo;
                    into <Code>XmlHttpRequest</Code> (<SourceLink href={PASCAL_SOURCES.googleJava}>Google Java Style</SourceLink>).
                    Rust says acronyms &ldquo;count as one word: use Uuid rather than UUID&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.rust}>Rust API Guidelines</SourceLink>). The converter does the same:{" "}
                    <Pair example={PASCAL_EXAMPLES.googleXmlJoined} /> and <Pair example={PASCAL_EXAMPLES.rustUuid} />.
                </P>

                <H3>.NET and Kotlin: IOStream for two letters</H3>
                <P>
                    A two-letter acronym keeps both capitals in .NET, which makes &ldquo;a special case&rdquo; for it, as in{" "}
                    <Code>IOStream</Code> (<SourceLink href={PASCAL_SOURCES.dotnetCapitalization}>Microsoft</SourceLink>),
                    and in Kotlin: &ldquo;For two-letter acronyms, use uppercase for both letters&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.kotlin}>Kotlin</SourceLink>). Longer acronyms are words in both, so{" "}
                    <Pair example={PASCAL_EXAMPLES.dotnetHtml} /> and <Pair example={PASCAL_EXAMPLES.kotlinXml} /> as they
                    expect. The converter makes no exception for two letters: <Pair example={PASCAL_EXAMPLES.twoLetter} />,
                    so in C# and Kotlin change it to <Code>IOStream</Code> by hand.
                </P>

                <H3>Python: HTTPServerError</H3>
                <P>
                    Python&apos;s style guide takes the opposite side from Rust: &ldquo;HTTPServerError is better than
                    HttpServerError&rdquo; (<SourceLink href={PASCAL_SOURCES.pep8}>PEP 8</SourceLink>). Here{" "}
                    <Pair example={PASCAL_EXAMPLES.pep8Error} />, so for a Python class put the capitals of the acronym
                    back by hand. The other rules for{" "}
                    <InlineLink href="/guides/python-naming-conventions">Python class names</InlineLink> are in the PEP 8
                    guide.
                </P>
            </section>

            {/* A16–A20 – honest limits */}
            <section className="space-y-4">
                <H2 id="human-check">Where the result needs a human check</H2>
                <P>
                    The rules read letters, not meaning, so four kinds of text come out in a form worth reading before you use
                    it.
                </P>

                <H3>Names with an inner capital, like iPhone and eBay</H3>
                <P>
                    A capital inside a word reads as a word boundary, and the first letter is always made a capital:{" "}
                    <Pair example={PASCAL_EXAMPLES.brandPhone} />, <Pair example={PASCAL_EXAMPLES.brandIos} /> and{" "}
                    <Pair example={PASCAL_EXAMPLES.brandEbay} />. Google&apos;s guide says a word such as iOS &ldquo;is not
                    really in camel case per se&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.googleJsCamel}>Google JavaScript Style</SourceLink>), so write{" "}
                    <Code>IosApp</Code> or start the type name with another word.
                </P>

                <H3>Names that start with a digit</H3>
                <P>
                    <Pair example={PASCAL_EXAMPLES.digitFirst} />, which cannot be a class name: JavaScript identifiers
                    &ldquo;are not allowed to start with numbers&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.mdnIdentifiers}>MDN</SourceLink>), and neither are Python ones (
                    <SourceLink href={PASCAL_SOURCES.pythonIdentifiers}>Python</SourceLink>). Write the number as a word:{" "}
                    <Code>SecondPlace</Code>.
                </P>

                <H3>Symbols and leading underscores</H3>
                <P>
                    Symbols disappear: <Pair example={PASCAL_EXAMPLES.symbols} /> and{" "}
                    <Pair example={PASCAL_EXAMPLES.underscore} />. Write the names of languages as words before you convert
                    them, as in <Code>CppParser</Code> or <Code>CSharpClient</Code>, and add back by hand any prefix your
                    codebase needs.
                </P>

                <H3>Accented letters</H3>
                <P>
                    Accented letters are kept: <Pair example={PASCAL_EXAMPLES.accents} />. JavaScript accepts that, since
                    identifiers may use Unicode letters (<SourceLink href={PASCAL_SOURCES.mdnIdentifiers}>MDN</SourceLink>),
                    but Google&apos;s guide first converts the phrase &ldquo;to plain ASCII&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.googleJsCamel}>Google JavaScript Style</SourceLink>), so in code that
                    follows it, write <Code>CafeResume</Code>.
                </P>
            </section>

            {/* A21–A26 – use cases */}
            <section className="space-y-4">
                <H2 id="where-used">Where PascalCase is used</H2>
                <P>
                    PascalCase marks the names that define a shape: types, classes and components. The values those shapes
                    hold take camelCase or snake_case.
                </P>

                <H3>Classes, interfaces and types</H3>
                <P>
                    &ldquo;C# programs use PascalCase for type names, namespaces, and all public members&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.csharpIdentifiers}>Microsoft</SourceLink>). Google writes class names
                    in UpperCamelCase in Java (<SourceLink href={PASCAL_SOURCES.googleJavaClasses}>Google Java Style</SourceLink>)
                    and JavaScript (<SourceLink href={PASCAL_SOURCES.googleJsClasses}>Google JavaScript Style</SourceLink>),
                    and in TypeScript adds interfaces, types and enums (
                    <SourceLink href={PASCAL_SOURCES.googleTs}>Google TypeScript Style</SourceLink>). Kotlin names classes
                    and objects in upper camel case (<SourceLink href={PASCAL_SOURCES.kotlin}>Kotlin</SourceLink>), Swift
                    types and protocols are UpperCamelCase (<SourceLink href={PASCAL_SOURCES.swift}>Swift</SourceLink>), and
                    Dart names types the same way (<SourceLink href={PASCAL_SOURCES.dart}>Effective Dart</SourceLink>):{" "}
                    <Pair example={PASCAL_EXAMPLES.phrase} />.
                </P>

                <H3>React components</H3>
                <P>
                    React component names &ldquo;must start with a capital letter or they won&apos;t work&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.react}>React</SourceLink>), and Google&apos;s TypeScript guide lists
                    component functions in TSX among the UpperCamelCase names (
                    <SourceLink href={PASCAL_SOURCES.googleTs}>Google TypeScript Style</SourceLink>):{" "}
                    <Pair example={PASCAL_EXAMPLES.component} />.
                </P>

                <H3>Exported names in Go</H3>
                <P>
                    In Go the capital is part of the language: whether a name is visible outside its package depends on
                    &ldquo;whether its first character is upper case&rdquo; (
                    <SourceLink href={PASCAL_SOURCES.go}>Effective Go</SourceLink>). An unexported field{" "}
                    <Code>{PASCAL_EXAMPLES.goExported.input}</Code> gets the exported getter{" "}
                    <Code>{PASCAL_EXAMPLES.goExported.output}</Code>. The converter does not know what you want to export,
                    so use it only for names that should be public.
                </P>

                <H3>Python classes and Rust types</H3>
                <P>
                    &ldquo;Class names should normally use the CapWords convention&rdquo; in Python (
                    <SourceLink href={PASCAL_SOURCES.pep8}>PEP 8</SourceLink>), with acronyms in capitals, as{" "}
                    <a href="#acronyms" className={LINK_CLASS}>shown above</a>. Rust uses UpperCamelCase for types and
                    traits (<SourceLink href={PASCAL_SOURCES.rust}>Rust API Guidelines</SourceLink>).
                </P>

                <H3>Multi-word hashtags</H3>
                <P>
                    Outside code, Massachusetts&apos; guide to accessible posts says to &ldquo;format multi-word hashtags in
                    #camelCase or #PascalCase&rdquo;, so that screen readers read the words as intended (
                    <SourceLink href={PASCAL_SOURCES.massGov}>Mass.gov</SourceLink>,{" "}
                    <SourceLink href={PASCAL_SOURCES.cuny}>CUNY</SourceLink>): <Pair example={PASCAL_EXAMPLES.hashtag} />,
                    and you add the <Code>#</Code>.
                </P>
            </section>

            {/* A27 – limit of use */}
            <section className="space-y-4">
                <H2 id="not-the-convention">Where PascalCase is not the convention</H2>
                <P>
                    Variables, parameters, functions and methods in JavaScript and TypeScript are lowerCamelCase (
                    <SourceLink href={PASCAL_SOURCES.googleTs}>Google TypeScript Style</SourceLink>). .NET uses PascalCasing
                    for everything &ldquo;except parameter names&rdquo;, which are camelCase (
                    <SourceLink href={PASCAL_SOURCES.dotnetCapitalization}>Microsoft</SourceLink>). Python names functions
                    and variables in snake_case (<SourceLink href={PASCAL_SOURCES.pep8}>PEP 8</SourceLink>). In Go a capital
                    makes a name public (<SourceLink href={PASCAL_SOURCES.go}>Effective Go</SourceLink>), so do not add one
                    for looks. PascalCase belongs on the names of types.
                </P>
            </section>

            {/* A28 – sub-segment, returns to PascalCase */}
            <section className="space-y-4">
                <H2 id="camel-snake-kebab" grouping>How PascalCase differs from camelCase, snake_case and kebab-case</H2>
                <P>
                    All four split the words the same way and differ in how they join them. camelCase starts with a
                    lowercase word, for variables and functions: the{" "}
                    <InlineLink href="/camel-case-converter">camelCase Converter</InlineLink> turns{" "}
                    <Code>{PASCAL_NEIGHBOURS.camel.input}</Code> into <Code>{PASCAL_NEIGHBOURS.camel.output}</Code>.
                    snake_case joins lowercase words with underscores, the choice of Python, Rust and SQL: the{" "}
                    <InlineLink href="/snake-case-converter">snake_case Converter</InlineLink> gives{" "}
                    <Code>{PASCAL_NEIGHBOURS.snake.output}</Code>. kebab-case uses hyphens, for names a browser or a shell
                    reads: the <InlineLink href="/kebab-case-converter">kebab-case Converter</InlineLink> gives{" "}
                    <Code>{PASCAL_NEIGHBOURS.kebab.output}</Code>. Use PascalCase when the name is a type, a class or a
                    component. The guide to{" "}
                    <InlineLink href="/guides/naming-conventions-and-case-styles">case styles in code</InlineLink> shows
                    what each language uses for its other names.
                </P>
            </section>

            {/* A29 – supplementary */}
            <section className="space-y-5 border-t pt-10">
                <H2 id="faq">Questions about PascalCase</H2>
                <div className="space-y-4">
                    {PASCAL_FAQS.map((faq, index) => (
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
