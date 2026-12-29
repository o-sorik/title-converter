import { Code, FaqList, GuideTable, H2, H3, InlineLink, OnThisPage, P, SourceLink } from "@/components/guides/guide-elements"
import {
    CASE_STYLE_ROWS,
    CHOICE_ROWS,
    LANGUAGE_ROWS,
    LAYER_ROWS,
    NAMING_CONSTANT,
    NAMING_FAQS,
    NAMING_PHRASE,
    NAMING_SOURCES as SOURCES,
} from "@/lib/naming-conventions-content"

const SECTIONS = [
    { id: "case-styles", label: "Five case styles" },
    { id: "by-language", label: "By language" },
    { id: "camel-vs-snake", label: "camelCase vs snake_case" },
    { id: "between-systems", label: "Between systems" },
    { id: "keep-one", label: "Keeping one style" },
    { id: "faq", label: "Questions" },
]

export function NamingConventionsGuide() {
    return (
        <article className="space-y-12">
            {/* A1 – intro */}
            <div className="space-y-6">
                <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    A naming convention in code sets how a multi-word name is written: camelCase, PascalCase, snake_case,
                    kebab-case or SCREAMING_SNAKE_CASE. The language usually decides. Python uses snake_case for functions,
                    JavaScript style guides use camelCase, and most languages here use PascalCase for classes and types.
                </p>
                <OnThisPage items={SECTIONS} />
            </div>

            {/* A2–A7 – the styles */}
            <section className="space-y-4">
                <H2 id="case-styles">Five case styles compared</H2>
                <P>
                    Each style answers one question: how do you show where a word begins when a name cannot contain spaces?
                    Here is the phrase &ldquo;{NAMING_PHRASE.input}&rdquo; in all five.
                </P>
                <GuideTable
                    label="Five case styles"
                    head={["Style", "Example", "What separates words", "Typical use"]}
                    rows={CASE_STYLE_ROWS.map(({ style, example, separator, typical }) => ({
                        key: style,
                        cells: [style, <Code key="example">{example}</Code>, separator, typical],
                    }))}
                />

                <H3>camelCase</H3>
                <P>
                    The first word is lowercase and every later word starts with a capital: <Code>{NAMING_PHRASE.camel}</Code>.
                    Google&apos;s style guides call it lowerCamelCase. The longer name is more exact, since MDN uses
                    &ldquo;camel case&rdquo; for names that start with a capital too (
                    <SourceLink href={SOURCES.mdnCamel}>MDN</SourceLink>). To rewrite a name this way, use the <InlineLink href="/camel-case-converter">camelCase Converter</InlineLink>.
                </P>

                <H3>PascalCase</H3>
                <P>
                    Every word starts with a capital, including the first: <Code>{NAMING_PHRASE.pascal}</Code>. Google calls it
                    UpperCamelCase, and Python&apos;s PEP 8 calls it CapWords (
                    <SourceLink href={SOURCES.pep8Styles}>PEP 8</SourceLink>). The{" "}
                    <InlineLink href="/pascal-case-converter">PascalCase Converter</InlineLink> produces this form.
                </P>

                <H3>snake_case</H3>
                <P>
                    Letters are lowercase and underscores replace the spaces: <Code>{NAMING_PHRASE.snake}</Code> (
                    <SourceLink href={SOURCES.mdnSnake}>MDN</SourceLink>). The{" "}
                    <InlineLink href="/snake-case-converter">snake_case Converter</InlineLink> also turns camelCase names into
                    this form.
                </P>

                <H3>kebab-case</H3>
                <P>
                    Letters are lowercase and hyphens replace the spaces: <Code>{NAMING_PHRASE.kebab}</Code> (
                    <SourceLink href={SOURCES.mdnKebab}>MDN</SourceLink>). In most programming languages a hyphen is the minus
                    sign: JavaScript reads <Code>first-name</Code> as a subtraction (
                    <SourceLink href={SOURCES.mdnSubtraction}>MDN</SourceLink>). That is why the style is found in CSS, HTML
                    and package names. The <InlineLink href="/kebab-case-converter">kebab-case Converter</InlineLink> writes
                    names this way.
                </P>

                <H3>SCREAMING_SNAKE_CASE</H3>
                <P>
                    This is snake_case in capitals: <Code>{NAMING_CONSTANT.snake}</Code> becomes{" "}
                    <Code>{NAMING_CONSTANT.screaming}</Code>. Google&apos;s guides call it CONSTANT_CASE (
                    <SourceLink href={SOURCES.googleJs}>JavaScript</SourceLink>) or UPPER_SNAKE_CASE (
                    <SourceLink href={SOURCES.googleJava}>Java</SourceLink>). It marks constants in many languages. The
                    environment variables of standard POSIX utilities also use only uppercase letters, digits and underscores (
                    <SourceLink href={SOURCES.posixEnv}>POSIX</SourceLink>).
                </P>
            </section>

            {/* A8–A12 – by language */}
            <section className="space-y-4">
                <H2 id="by-language">Which case style each language uses</H2>
                <P>
                    Find your language, then the kind of name. Constants are where the languages differ most: C# writes them
                    like its class names, and Go has no separate style for them. Each row links to the guide it comes from.
                </P>
                <GuideTable
                    label="Case style by language"
                    head={["Language", "Variables and functions", "Classes and types", "Constants", "Source"]}
                    rows={LANGUAGE_ROWS.map(({ language, values, types, constants, source }) => ({
                        key: language,
                        cells: [language, values, types, constants, <SourceLink key="source" href={source.href}>{source.label}</SourceLink>],
                    }))}
                />

                <H3>Python</H3>
                <P>
                    Python&apos;s style guide is PEP 8. Functions and variables take snake_case, classes take
                    PascalCase, and constants take capitals with underscores (
                    <SourceLink href={SOURCES.pep8Naming}>PEP 8</SourceLink>). Leading underscores, file names and the
                    exceptions are covered in <InlineLink href="/guides/python-naming-conventions">Python naming conventions</InlineLink>.
                </P>

                <H3>JavaScript and TypeScript</H3>
                <P>
                    The rows above come from Google&apos;s style guides. They are one company&apos;s rules, and the languages
                    themselves do not enforce them. Both guides use camelCase for variables, functions and methods, and
                    PascalCase for classes. TypeScript adds interfaces, types and enums to the PascalCase group (
                    <SourceLink href={SOURCES.googleTs}>Google TypeScript Style</SourceLink>).
                </P>

                <H3>Java, Kotlin and C#</H3>
                <P>
                    All three write types in PascalCase, then split on methods. Java and Kotlin use camelCase, as in{" "}
                    <Code>getUserName()</Code>. C# uses PascalCase, as in <Code>GetUserName()</Code>, and keeps camelCase for
                    arguments and local variables. C# constants are PascalCase as well, so <Code>MaxRetryCount</Code> replaces{" "}
                    <Code>{NAMING_CONSTANT.screaming}</Code> (<SourceLink href={SOURCES.csharp}>Microsoft</SourceLink>).
                </P>

                <H3>Go, Rust and PHP</H3>
                <P>
                    In Go the first letter has a job: a name that starts with a capital is visible outside its package. For the
                    rest, Go asks for &ldquo;MixedCaps or mixedCaps rather than underscores&rdquo; (
                    <SourceLink href={SOURCES.go}>Effective Go</SourceLink>). Effective Go words this as a rule for
                    multi-word names in general, so the table repeats it for types and constants.
                </P>
                <P>
                    Rust splits by role: snake_case for functions and variables, PascalCase for types (
                    <SourceLink href={SOURCES.rust}>Rust API Guidelines</SourceLink>). PHP&apos;s PSR-1 sets PascalCase for
                    classes, which it calls StudlyCaps, and camelCase for methods. On properties it &ldquo;intentionally
                    avoids any recommendation&rdquo; (<SourceLink href={SOURCES.psr1}>PSR-1</SourceLink>).
                </P>
            </section>

            {/* A13–A16 – choosing */}
            <section className="space-y-4">
                <H2 id="camel-vs-snake">camelCase vs snake_case: which one to use</H2>
                <P>
                    Use the one your language already uses; if it has no convention, pick one and apply it everywhere. An
                    existing project comes first. PEP 8 says this about its own rules: &ldquo;Consistency within a project is
                    more important&rdquo; (<SourceLink href={SOURCES.pep8Consistency}>PEP 8</SourceLink>).
                </P>
                <GuideTable
                    label="When to choose camelCase or snake_case"
                    head={["What to check", "Choose camelCase", "Choose snake_case"]}
                    rows={CHOICE_ROWS.map(({ situation, camel, snake }) => ({ key: situation, cells: [situation, camel, snake] }))}
                />

                <H3>What readability studies found</H3>
                <P>
                    Two studies tested the styles and reached different conclusions. In 2009, Binkley and colleagues tested 135
                    programmers and non-programmers. camelCase led to higher accuracy, and people trained in it recognized it
                    faster (<SourceLink href={SOURCES.binkley2009}>Binkley et al.</SourceLink>).
                </P>
                <P>
                    In 2010, Sharif and Maletic repeated the test with programmers only, most of them trained in underscores.
                    Accuracy did not differ, and camelCase names took 932 ms, or 20%, longer on average. They also report that
                    camelCase was 13.5% slower overall in the 2009 data (
                    <SourceLink href={SOURCES.sharif2010}>Sharif and Maletic</SourceLink>). Neither result is a good reason to go
                    against the convention of your language.
                </P>

                <H3>camelCase vs PascalCase</H3>
                <P>
                    The only visible difference is the first letter, and it usually tells you what the name stands for:{" "}
                    <Code>shoppingCart</Code> is a value and <Code>ShoppingCart</Code> is its type. Google&apos;s JavaScript and
                    TypeScript guides both draw that line. In Go the same letter changes who can use the name.
                </P>

                <H3>snake_case vs kebab-case</H3>
                <P>
                    Both split a name in the same places and use a different mark. Python projects often need both. PyPI treats
                    dots, hyphens and underscores in a project name as the same character and normalizes them to a hyphen (
                    <SourceLink href={SOURCES.pypaNames}>PyPA</SourceLink>). An imported name cannot contain a hyphen (
                    <SourceLink href={SOURCES.pythonIdentifiers}>Python</SourceLink>). So you can install{" "}
                    <Code>my-package</Code> and import <Code>my_package</Code>.
                </P>
            </section>

            {/* A17 – crossing systems */}
            <section className="space-y-4">
                <H2 id="between-systems">When a name moves between conventions</H2>
                <P>
                    One piece of data often passes through several systems, each with its own convention. A user&apos;s first name
                    can take four forms on its way from the database to the screen:
                </P>
                <GuideTable
                    label="One name in four layers"
                    head={["Layer", "Name"]}
                    rows={LAYER_ROWS.map(({ layer, name }) => ({ key: layer, cells: [layer, <Code key="name">{name}</Code>] }))}
                />
                <P>
                    Some of these forms have a technical reason. PostgreSQL folds unquoted names to lowercase, so a column
                    created as <Code>{NAMING_PHRASE.camel}</Code> is stored as <Code>userfirstname</Code> and the word breaks
                    are lost (<SourceLink href={SOURCES.postgres}>PostgreSQL</SourceLink>). Others are a choice: Google&apos;s
                    JSON guide requires camelCase property names, but that is Google&apos;s rule and not part of the JSON
                    standard (<SourceLink href={SOURCES.googleJson}>Google JSON Style</SourceLink>).
                </P>
                <P>
                    Convert names once, at the boundary between two systems: where you read the database row or build the API
                    response. Code on each side then sees a single style, and nobody has to remember which spelling a function
                    expects.
                </P>
            </section>

            {/* A18 – keeping it */}
            <section className="space-y-4">
                <H2 id="keep-one">How to keep one naming convention in a project</H2>
                <P>A written rule and an automatic check do most of the work:</P>
                <ol className="list-decimal pl-6 space-y-2 text-zinc-700 dark:text-zinc-300">
                    <li>
                        <span className="font-medium text-foreground">Write the rule down.</span> One line per kind of name is
                        enough: variables, functions, types, constants, files.
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Turn on a linter.</span> The <Code>camelcase</Code> rule in
                        ESLint looks for underscores inside names, and its documentation says to turn it off if your standard is
                        underscores (<SourceLink href={SOURCES.eslint}>ESLint</SourceLink>). Pylint checks names against PEP 8 by
                        default and has ready-made settings for snake_case, camelCase, PascalCase and UPPER_CASE (
                        <SourceLink href={SOURCES.pylint}>Pylint</SourceLink>).
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Apply it to new files first.</span> Renaming everything at
                        once produces a large change that is hard to review and can break code that uses the old names. Rename old
                        code when you are already editing it.
                    </li>
                </ol>
            </section>

            {/* A19 – bridge */}
            <section className="space-y-4 border-t pt-10">
                <H2 id="outside-code" grouping>Naming conventions outside code</H2>
                <P>
                    Files, folders and database tables have conventions of their own. A file name may need a date or a version
                    number, and a table name raises the question of singular or plural. The five case styles still apply there,
                    but they settle only how the words are joined.
                </P>
            </section>

            {/* A20 – FAQ */}
            <section className="space-y-5">
                <H2 id="faq">Questions about case styles</H2>
                <FaqList faqs={NAMING_FAQS} />
            </section>
        </article>
    )
}
