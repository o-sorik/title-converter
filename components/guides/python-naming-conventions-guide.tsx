import { Code, FaqList, GuideTable, H2, H3, InlineLink, OnThisPage, P, SourceLink } from "@/components/guides/guide-elements"
import {
    PYTHON_CONVERSIONS,
    PYTHON_FAQS,
    PYTHON_NAME_ROWS,
    PYTHON_SOURCES as SOURCES,
    UNDERSCORE_ROWS,
} from "@/lib/python-naming-content"

const SECTIONS = [
    { id: "by-type", label: "By type of name" },
    { id: "underscores", label: "Underscores" },
    { id: "avoid", label: "Names to avoid" },
    { id: "exceptions", label: "Where rules bend" },
    { id: "convert", label: "Converting names" },
    { id: "check", label: "Checking names" },
    { id: "faq", label: "Questions" },
]

export function PythonNamingConventionsGuide() {
    return (
        <article className="space-y-12">
            {/* B1 – intro */}
            <div className="space-y-6">
                <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                    Python naming conventions come from PEP 8. Use snake_case for variables, functions, methods and modules,
                    PascalCase (PEP 8 calls it CapWords) for classes and exceptions, and capitals with underscores for
                    constants. A leading underscore marks a name as internal.
                </p>
                <OnThisPage items={SECTIONS} />
            </div>

            {/* B2–B8 – by type of name */}
            <section className="space-y-4">
                <H2 id="by-type">PEP 8 naming conventions by type of name</H2>
                <GuideTable
                    label="PEP 8 style by type of name"
                    head={["Type of name", "Style", "Example", "PEP 8 section"]}
                    rows={PYTHON_NAME_ROWS.map(({ type, style, example, section, href }) => ({
                        key: type,
                        cells: [type, style, <Code key="example">{example}</Code>, <SourceLink key="section" href={href}>{section}</SourceLink>],
                    }))}
                />
                <P>The sections below explain each row and the details that do not fit in a table.</P>

                <H3>Variables and functions</H3>
                <P>
                    Function names are &ldquo;lowercase, with words separated by underscores as necessary to improve
                    readability&rdquo;, and variables follow the same rule (
                    <SourceLink href={SOURCES.pep8Functions}>PEP 8</SourceLink>). So a variable is <Code>total_price</Code> and a
                    function is <Code>get_user_name()</Code>. If you are starting from plain words or camelCase, the{" "}
                    <InlineLink href="/snake-case-converter">snake_case Converter</InlineLink> writes the name for you.
                </P>

                <H3>Methods and arguments</H3>
                <P>
                    Methods and arguments are named like functions and variables. The first argument has a fixed name:{" "}
                    <Code>self</Code> in an instance method and <Code>cls</Code> in a class method (
                    <SourceLink href={SOURCES.pep8Arguments}>PEP 8</SourceLink>).
                </P>

                <H3>Classes and exceptions</H3>
                <P>
                    Classes use CapWords, better known as PascalCase: <Code>ShoppingCart</Code> (
                    <SourceLink href={SOURCES.pep8Classes}>PEP 8</SourceLink>). Exceptions are classes, so they look the same. Add
                    the suffix <Code>Error</Code> when the exception really is an error, as in <Code>InvalidInputError</Code> (
                    <SourceLink href={SOURCES.pep8Exceptions}>PEP 8</SourceLink>). To build a class name from a phrase, use the{" "}
                    <InlineLink href="/pascal-case-converter">PascalCase Converter</InlineLink>.
                </P>

                <H3>Constants and enum members</H3>
                <P>
                    Constants sit at module level in capitals with underscores: <Code>MAX_RETRY_COUNT</Code> (
                    <SourceLink href={SOURCES.pep8Constants}>PEP 8</SourceLink>). The capitals are a message to other
                    programmers. Python does not stop code from assigning a new value to the name. For enum members, the Python
                    documentation says &ldquo;we strongly recommend using UPPER_CASE names&rdquo; (
                    <SourceLink href={SOURCES.enumHowto}>Enum HOWTO</SourceLink>).
                </P>

                <H3>Modules, packages and file names</H3>
                <P>
                    A module is a <Code>.py</Code> file, so the module rule is also the file name rule: short, lowercase, with
                    underscores where they help, as in <Code>data_loader.py</Code>. Packages follow the same rule, except that
                    &ldquo;the use of underscores is discouraged&rdquo; (
                    <SourceLink href={SOURCES.pep8Modules}>PEP 8</SourceLink>).
                </P>
                <P>
                    Never put a hyphen in a file you plan to import. Python names contain letters, digits and underscores (
                    <SourceLink href={SOURCES.identifiers}>Python reference</SourceLink>), so{" "}
                    <Code>import data-loader</Code> is a <Code>SyntaxError</Code>. Google&apos;s Python guide bans hyphens in file
                    names outright (<SourceLink href={SOURCES.googleFiles}>Google Python Style</SourceLink>).
                </P>
                <P>
                    The name on PyPI is a separate thing. PyPI normalizes dots, hyphens and underscores to one hyphen (
                    <SourceLink href={SOURCES.pypaNames}>PyPA</SourceLink>), so a project called <Code>my-package</Code> can hold
                    a package you import as <Code>my_package</Code>. The{" "}
                    <InlineLink href="/kebab-case-converter">kebab-case Converter</InlineLink> writes the hyphenated form.
                </P>

                <H3>Type variables</H3>
                <P>
                    Type variables use CapWords and stay short: <Code>T</Code>, <Code>AnyStr</Code>, <Code>Num</Code>. Add{" "}
                    <Code>_co</Code> for covariant and <Code>_contra</Code> for contravariant ones (
                    <SourceLink href={SOURCES.pep8TypeVariables}>PEP 8</SourceLink>).
                </P>
            </section>

            {/* B9–B13 – underscores */}
            <section className="space-y-4">
                <H2 id="underscores">What underscores mean in Python names</H2>
                <P>
                    An underscore at the start or end of a name carries information. Part of it is convention, and part is
                    behavior built into Python.
                </P>
                <GuideTable
                    label="Underscore forms in Python names"
                    head={["Form", "Meaning", "Who applies it"]}
                    rows={UNDERSCORE_ROWS.map(({ form, meaning, effect }) => ({
                        key: form,
                        cells: [<Code key="form">{form}</Code>, meaning, effect],
                    }))}
                />

                <H3><code>_name</code>: internal use</H3>
                <P>
                    PEP 8 calls one leading underscore a &ldquo;weak &lsquo;internal use&rsquo; indicator&rdquo;.{" "}
                    <Code>from M import *</Code> skips such names (<SourceLink href={SOURCES.pep8Styles}>PEP 8</SourceLink>), but
                    any code can still reach them. Private variables that cannot be accessed from outside an object
                    &ldquo;don&rsquo;t exist in Python&rdquo; (
                    <SourceLink href={SOURCES.privateVariables}>Python tutorial</SourceLink>).
                </P>

                <H3><code>name_</code>: avoiding a keyword</H3>
                <P>
                    When the natural name is a Python keyword, add an underscore at the end. PEP 8 prefers{" "}
                    <Code>class_</Code> to a misspelling such as <Code>clss</Code> (
                    <SourceLink href={SOURCES.pep8Arguments}>PEP 8</SourceLink>).
                </P>

                <H3><code>__name</code>: name mangling</H3>
                <P>
                    Inside a class, Python rewrites a name with two leading underscores to include the class name:{" "}
                    <Code>__a</Code> in class <Code>Foo</Code> becomes <Code>_Foo__a</Code> (
                    <SourceLink href={SOURCES.privateVariables}>Python tutorial</SourceLink>). The purpose is to stop a subclass
                    from overwriting the attribute by accident. PEP 8 recommends it only for that (
                    <SourceLink href={SOURCES.pep8Methods}>PEP 8</SourceLink>), and it does not hide data.
                </P>

                <H3><code>__name__</code>: reserved for Python</H3>
                <P>
                    Names such as <Code>__init__</Code> belong to Python. PEP 8 is direct about them: &ldquo;Never invent such
                    names; only use them as documented&rdquo; (<SourceLink href={SOURCES.pep8Styles}>PEP 8</SourceLink>).
                </P>
            </section>

            {/* B14 – names to avoid */}
            <section className="space-y-4">
                <H2 id="avoid">Names to avoid in Python</H2>
                <P>Some names are hard to read, and others do not run at all:</P>
                <ul className="list-disc pl-6 space-y-2 text-zinc-700 dark:text-zinc-300">
                    <li>
                        <span className="font-medium text-foreground">Single letters <Code>l</Code>, <Code>O</Code> and <Code>I</Code>.</span>{" "}
                        In some fonts they look like 1 and 0 (<SourceLink href={SOURCES.pep8Avoid}>PEP 8</SourceLink>).
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Keywords.</span> <Code>class = 1</Code> is a{" "}
                        <Code>SyntaxError</Code>.
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Names that start with a digit.</span>{" "}
                        <Code>2nd = 1</Code> is a <Code>SyntaxError</Code> too (
                        <SourceLink href={SOURCES.identifiers}>Python reference</SourceLink>).
                    </li>
                </ul>
                <P>
                    <Code>match</Code>, <Code>case</Code> and <Code>type</Code> are allowed. They are soft keywords, reserved only
                    in specific contexts (<SourceLink href={SOURCES.softKeywords}>Python reference</SourceLink>), so{" "}
                    <Code>match = 1</Code> works.
                </P>
            </section>

            {/* B15–B19 – exceptions */}
            <section className="space-y-4">
                <H2 id="exceptions">Where PEP 8 naming rules bend</H2>
                <P>
                    PEP 8 puts the project ahead of itself: &ldquo;Consistency within a project is more important&rdquo; (
                    <SourceLink href={SOURCES.pep8Consistency}>PEP 8</SourceLink>). These are the common cases where you will see
                    other names.
                </P>

                <H3>Older code that uses mixedCase</H3>
                <P>
                    PEP 8 allows mixedCase where it is already the prevailing style (
                    <SourceLink href={SOURCES.pep8Functions}>PEP 8</SourceLink>). The standard library has examples:{" "}
                    <Code>setUp()</Code> in <SourceLink href={SOURCES.unittest}>unittest</SourceLink> and{" "}
                    <Code>getLogger()</Code> in <SourceLink href={SOURCES.logging}>logging</SourceLink>. In{" "}
                    <Code>threading</Code>, the old camelCase names have been deprecated since Python 3.10 (
                    <SourceLink href={SOURCES.threading}>threading</SourceLink>). If you maintain code in that style, the{" "}
                    <InlineLink href="/camel-case-converter">camelCase Converter</InlineLink> keeps new names consistent with it.
                </P>

                <H3>Acronyms in class names</H3>
                <P>
                    PEP 8 keeps every letter of an acronym in capitals: &ldquo;HTTPServerError is better than
                    HttpServerError&rdquo; (<SourceLink href={SOURCES.pep8Styles}>PEP 8</SourceLink>). Our PascalCase converter
                    treats an acronym as an ordinary word and returns <Code>HttpServerError</Code>, so restore the capitals by
                    hand for Python.
                </P>

                <H3>Classes with lowercase names</H3>
                <P>
                    <Code>int</Code>, <Code>str</Code> and <Code>list</Code> are lowercase classes. PEP 8 notes a separate
                    convention for built-in names, most of which are single words (<SourceLink href={SOURCES.pep8Classes}>PEP 8</SourceLink>).{" "}
                    <Code>collections.deque</Code> is a lowercase class as well (
                    <SourceLink href={SOURCES.collections}>collections</SourceLink>). For your own classes, use CapWords.
                </P>

                <H3>Mathematical notation</H3>
                <P>
                    Google&apos;s Python guide accepts short names that match the notation in a paper or an algorithm, as long as
                    you cite the source in a comment or docstring (
                    <SourceLink href={SOURCES.googleMath}>Google Python Style</SourceLink>). This is Google&apos;s rule for
                    its own code.
                </P>
            </section>

            {/* B20 – converting */}
            <section className="space-y-4">
                <H2 id="convert">How to convert names to PEP 8 style</H2>
                <P>Three steps bring an existing name in line with PEP 8:</P>
                <ol className="list-decimal pl-6 space-y-2 text-zinc-700 dark:text-zinc-300">
                    <li>
                        <span className="font-medium text-foreground">Decide what the name is.</span> A function, a class and a
                        constant each take a different style.
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Convert it.</span> The table shows what the converters on this
                        site return.
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Rename it with your editor&apos;s rename command.</span> It
                        updates the places that use the name. Leave public functions and classes alone unless you can also update
                        the code that calls them.
                    </li>
                </ol>
                <GuideTable
                    label="Names converted to PEP 8 style"
                    head={["Before", "Mode", "After", "Note"]}
                    rows={PYTHON_CONVERSIONS.map(({ before, modeLabel, after, note }) => ({
                        key: before,
                        cells: [<Code key="before">{before}</Code>, modeLabel, <Code key="after">{after}</Code>, note],
                    }))}
                />
            </section>

            {/* B21 – linters */}
            <section className="space-y-4">
                <H2 id="check">How to check Python names automatically</H2>
                <P>
                    Pylint checks names against PEP 8 by default and reports violations as <Code>invalid-name</Code> (
                    <SourceLink href={SOURCES.pylint}>Pylint</SourceLink>). In Ruff, the naming rules have the prefix{" "}
                    <Code>N</Code>, and only N999, the check for module names, is marked as enabled by default (
                    <SourceLink href={SOURCES.ruff}>Ruff</SourceLink>). To turn on the rest, add this to{" "}
                    <Code>pyproject.toml</Code>:
                </P>
                <pre className="overflow-x-auto rounded-xl border bg-zinc-100 dark:bg-zinc-800 p-4 text-sm font-mono">
                    <code>{`[tool.ruff.lint]\nextend-select = ["N"]`}</code>
                </pre>
            </section>

            {/* B22 – bridge to the hub */}
            <section className="space-y-4 border-t pt-10">
                <H2 id="other-languages" grouping>How Python differs from other languages</H2>
                <P>
                    Google&apos;s JavaScript guide writes functions in camelCase (
                    <SourceLink href={SOURCES.googleJs}>Google</SourceLink>), and C# uses PascalCase for methods and constants (
                    <SourceLink href={SOURCES.csharp}>Microsoft</SourceLink>). The same function has a different name in each, so
                    compare{" "}
                    <InlineLink href="/guides/naming-conventions-and-case-styles">naming conventions in other languages</InlineLink>{" "}
                    before you port code. In Python, PEP 8 still decides.
                </P>
            </section>

            {/* B23 – FAQ */}
            <section className="space-y-5">
                <H2 id="faq">Questions about Python naming conventions</H2>
                <FaqList faqs={PYTHON_FAQS} />
            </section>
        </article>
    )
}
