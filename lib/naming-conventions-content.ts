import type { GuideFaq } from "./guide-pages"

/**
 * Content for /guides/naming-conventions-and-case-styles (brief
 * docs/briefs/naming-conventions-hub.md in the strategy repo).
 *
 * Every converted name is kept as a literal; `naming-conventions-content.test.ts`
 * asserts each one against the engine. Claims about languages come from the
 * sources below only (F1–F22 in the brief). How the converters split words
 * belongs to the converter pages, not here.
 */

export const NAMING_SOURCES = {
  mdnCamel: "https://developer.mozilla.org/en-US/docs/Glossary/Camel_case",
  mdnSnake: "https://developer.mozilla.org/en-US/docs/Glossary/Snake_case",
  mdnKebab: "https://developer.mozilla.org/en-US/docs/Glossary/Kebab_case",
  mdnSubtraction: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Subtraction",
  pep8Styles: "https://peps.python.org/pep-0008/#descriptive-naming-styles",
  pep8Naming: "https://peps.python.org/pep-0008/#prescriptive-naming-conventions",
  pep8Consistency: "https://peps.python.org/pep-0008/#a-foolish-consistency-is-the-hobgoblin-of-little-minds",
  googleJs: "https://google.github.io/styleguide/jsguide.html#naming-rules-by-identifier-type",
  googleTs: "https://google.github.io/styleguide/tsguide.html#naming",
  googleJava: "https://google.github.io/styleguide/javaguide.html#s5.2-specific-identifier-names",
  googleJson: "https://google.github.io/styleguide/jsoncguide.html#Property_Name_Format",
  kotlin: "https://kotlinlang.org/docs/coding-conventions.html#naming-rules",
  csharp: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/identifier-names#naming-conventions",
  go: "https://go.dev/doc/effective_go#names",
  rust: "https://rust-lang.github.io/api-guidelines/naming.html",
  psr1: "https://www.php-fig.org/psr/psr-1/",
  pypaNames: "https://packaging.python.org/en/latest/specifications/name-normalization/",
  pythonIdentifiers: "https://docs.python.org/3/reference/lexical_analysis.html#identifiers",
  posixEnv: "https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap08.html",
  binkley2009: "https://doi.org/10.1109/ICPC.2009.5090039",
  sharif2010: "https://www.cs.kent.edu/~jmaletic/papers/ICPC2010-CamelCaseUnderScoreClouds.pdf",
  postgres: "https://www.postgresql.org/docs/current/sql-syntax-lexical.html#SQL-SYNTAX-IDENTIFIERS",
  eslint: "https://eslint.org/docs/latest/rules/camelcase",
  pylint: "https://pylint.readthedocs.io/en/stable/user_guide/messages/convention/invalid-name.html",
} as const

/** One phrase in every style. The screaming form takes two modes: snake_case, then UPPERCASE. */
export const NAMING_PHRASE = {
  input: "user first name",
  camel: "userFirstName",
  pascal: "UserFirstName",
  snake: "user_first_name",
  kebab: "user-first-name",
  screaming: "USER_FIRST_NAME",
} as const

/** The constant used as an example, in the order the two modes produce it. */
export const NAMING_CONSTANT = {
  input: "max retry count",
  snake: "max_retry_count",
  screaming: "MAX_RETRY_COUNT",
} as const

export const CASE_STYLE_ROWS: { style: string; example: string; separator: string; typical: string }[] = [
  { style: "camelCase", example: NAMING_PHRASE.camel, separator: "A capital from the second word on", typical: "Variables and functions in JavaScript, Java and Kotlin" },
  { style: "PascalCase", example: NAMING_PHRASE.pascal, separator: "A capital on every word", typical: "Classes and types" },
  { style: "snake_case", example: NAMING_PHRASE.snake, separator: "An underscore", typical: "Variables and functions in Python and Rust" },
  { style: "kebab-case", example: NAMING_PHRASE.kebab, separator: "A hyphen", typical: "CSS, HTML and package names" },
  { style: "SCREAMING_SNAKE_CASE", example: NAMING_PHRASE.screaming, separator: "An underscore, all letters capital", typical: "Constants and environment variables" },
]

/** The styles are named here in one vocabulary; each guide's own terms are in the text. */
export const LANGUAGE_ROWS: { language: string; values: string; types: string; constants: string; source: { label: string; href: string } }[] = [
  { language: "Python", values: "snake_case", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE", source: { label: "PEP 8", href: NAMING_SOURCES.pep8Naming } },
  { language: "JavaScript", values: "camelCase", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE", source: { label: "Google JavaScript Style", href: NAMING_SOURCES.googleJs } },
  { language: "TypeScript", values: "camelCase", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE", source: { label: "Google TypeScript Style", href: NAMING_SOURCES.googleTs } },
  { language: "Java", values: "camelCase", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE", source: { label: "Google Java Style", href: NAMING_SOURCES.googleJava } },
  { language: "Kotlin", values: "camelCase", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE", source: { label: "Kotlin conventions", href: NAMING_SOURCES.kotlin } },
  { language: "C#", values: "PascalCase for methods, camelCase for local variables", types: "PascalCase", constants: "PascalCase", source: { label: "Microsoft Learn", href: NAMING_SOURCES.csharp } },
  { language: "Go", values: "MixedCaps or mixedCaps", types: "MixedCaps or mixedCaps", constants: "MixedCaps or mixedCaps", source: { label: "Effective Go", href: NAMING_SOURCES.go } },
  { language: "Rust", values: "snake_case", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE", source: { label: "Rust API Guidelines", href: NAMING_SOURCES.rust } },
  { language: "PHP", values: "camelCase for methods, not specified for properties", types: "PascalCase", constants: "SCREAMING_SNAKE_CASE for class constants", source: { label: "PSR-1", href: NAMING_SOURCES.psr1 } },
]

export const CHOICE_ROWS: { situation: string; camel: string; snake: string }[] = [
  { situation: "Language", camel: "JavaScript, TypeScript, Java or Kotlin", snake: "Python or Rust" },
  { situation: "Where the name is stored", camel: "JSON that follows Google's JSON style guide", snake: "Unquoted PostgreSQL columns, which lose their capitals" },
  { situation: "Existing code", camel: "The project already uses camelCase", snake: "The project already uses snake_case" },
]

/** One name crossing four layers. Each value is converted from the one stored in the database. */
export const LAYER_ROWS: { layer: string; name: string; mode: "snake" | "camel" | "kebab" | "pascal" }[] = [
  { layer: "Database column", name: NAMING_PHRASE.snake, mode: "snake" },
  { layer: "JSON key", name: NAMING_PHRASE.camel, mode: "camel" },
  { layer: "CSS class", name: NAMING_PHRASE.kebab, mode: "kebab" },
  { layer: "Type", name: NAMING_PHRASE.pascal, mode: "pascal" },
]

export const NAMING_FAQS: GuideFaq[] = [
  {
    question: "What is the difference between camelCase and snake_case?",
    answer:
      "The way words are separated. camelCase removes the spaces and capitalizes each word after the first, as in userFirstName. snake_case keeps every letter lowercase and puts an underscore between words, as in user_first_name.",
  },
  {
    question: "Is PascalCase the same as camelCase?",
    answer:
      "Not in most style guides: PascalCase capitalizes the first letter, as in UserFirstName, and camelCase does not, as in userFirstName. The wording varies, though. MDN uses camel case for both and calls the first form upper camel case.",
  },
  {
    question: "Which case style is easiest to read?",
    answer:
      "Research does not name one winner. A 2009 study found higher accuracy with camelCase, while a 2010 study of programmers found no difference in accuracy and longer recognition times for camelCase. Following the style your language and project already use matters more.",
  },
  {
    question: "Can I mix naming conventions in one project?",
    answer:
      "Yes, when each style marks a kind of name. Python does this by design: classes are written like ShoppingCart, functions like get_user_name and constants like MAX_RETRY_COUNT. Avoid using two styles for the same kind of name.",
  },
  {
    question: "Is title case a naming convention in code?",
    answer:
      "No. Title case is for headlines and headings, and it keeps the spaces between words, which names in the languages above cannot contain. To format a headline or a label that people read, use the title case converter.",
    link: { anchor: "title case converter", href: "/" },
  },
]
