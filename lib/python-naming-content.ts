import type { GuideFaq } from "./guide-pages"

/**
 * Content for /guides/python-naming-conventions (brief
 * docs/briefs/python-naming-conventions.md in the strategy repo).
 *
 * Every converted name is kept as a literal; `python-naming-content.test.ts`
 * asserts each one against the engine. Claims come from the sources below only
 * (P-F1–P-F23 in the brief).
 */

const PEP8 = "https://peps.python.org/pep-0008/"

export const PYTHON_SOURCES = {
  pep8: PEP8,
  pep8Functions: `${PEP8}#function-and-variable-names`,
  pep8Arguments: `${PEP8}#function-and-method-arguments`,
  pep8Classes: `${PEP8}#class-names`,
  pep8Exceptions: `${PEP8}#exception-names`,
  pep8Constants: `${PEP8}#constants`,
  pep8Modules: `${PEP8}#package-and-module-names`,
  pep8TypeVariables: `${PEP8}#type-variable-names`,
  pep8Styles: `${PEP8}#descriptive-naming-styles`,
  pep8Methods: `${PEP8}#method-names-and-instance-variables`,
  pep8Avoid: `${PEP8}#names-to-avoid`,
  pep8Consistency: `${PEP8}#a-foolish-consistency-is-the-hobgoblin-of-little-minds`,
  enumHowto: "https://docs.python.org/3/howto/enum.html",
  identifiers: "https://docs.python.org/3/reference/lexical_analysis.html#identifiers",
  softKeywords: "https://docs.python.org/3/reference/lexical_analysis.html#soft-keywords",
  privateVariables: "https://docs.python.org/3/tutorial/classes.html#private-variables",
  unittest: "https://docs.python.org/3/library/unittest.html",
  logging: "https://docs.python.org/3/library/logging.html",
  threading: "https://docs.python.org/3/library/threading.html",
  collections: "https://docs.python.org/3/library/collections.html",
  googleFiles: "https://google.github.io/styleguide/pyguide.html#3163-file-naming",
  googleMath: "https://google.github.io/styleguide/pyguide.html#3165-mathematical-notation",
  googleJs: "https://google.github.io/styleguide/jsguide.html#naming-rules-by-identifier-type",
  csharp: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/identifier-names#naming-conventions",
  pypaNames: "https://packaging.python.org/en/latest/specifications/name-normalization/",
  pylint: "https://pylint.readthedocs.io/en/stable/user_guide/messages/convention/invalid-name.html",
  ruff: "https://docs.astral.sh/ruff/rules/#pep8-naming-n",
} as const

export const PYTHON_NAME_ROWS: { type: string; style: string; example: string; section: string; href: string }[] = [
  { type: "Variable", style: "snake_case", example: "total_price", section: "Variable names", href: PYTHON_SOURCES.pep8Functions },
  { type: "Function, method", style: "snake_case", example: "get_user_name()", section: "Function names", href: PYTHON_SOURCES.pep8Functions },
  { type: "Class", style: "CapWords", example: "ShoppingCart", section: "Class names", href: PYTHON_SOURCES.pep8Classes },
  { type: "Exception", style: "CapWords, ending in Error", example: "InvalidInputError", section: "Exception names", href: PYTHON_SOURCES.pep8Exceptions },
  { type: "Constant", style: "UPPER_CASE_WITH_UNDERSCORES", example: "MAX_RETRY_COUNT", section: "Constants", href: PYTHON_SOURCES.pep8Constants },
  { type: "Module (.py file)", style: "Short, lowercase, underscores if needed", example: "data_loader.py", section: "Module names", href: PYTHON_SOURCES.pep8Modules },
  { type: "Package", style: "Short, lowercase, no underscores if possible", example: "dataloader", section: "Package names", href: PYTHON_SOURCES.pep8Modules },
  { type: "Type variable", style: "CapWords, short", example: "AnyStr", section: "Type variables", href: PYTHON_SOURCES.pep8TypeVariables },
  { type: "Internal name", style: "Leading underscore", example: "_internal_cache", section: "Naming styles", href: PYTHON_SOURCES.pep8Styles },
]

export const UNDERSCORE_ROWS: { form: string; meaning: string; effect: string }[] = [
  { form: "_name", meaning: "For internal use", effect: "Convention, but import * skips the name" },
  { form: "name_", meaning: "Avoids a clash with a keyword", effect: "Convention only" },
  { form: "__name", meaning: "Avoids a clash in subclasses", effect: "Python rewrites the name" },
  { form: "__name__", meaning: "Special name defined by Python", effect: "Python uses the documented ones" },
]

export interface PythonConversion {
  before: string
  /** Modes in the order they are applied. */
  modes: ("snake" | "pascal" | "upper")[]
  modeLabel: string
  after: string
  note: string
}

/** Existing names rewritten by the converters. The engine lowercases acronyms, so one row needs a hand fix. */
export const PYTHON_CONVERSIONS: PythonConversion[] = [
  { before: "getUserName", modes: ["snake"], modeLabel: "snake_case", after: "get_user_name", note: "Function" },
  { before: "getHTTPResponse", modes: ["snake"], modeLabel: "snake_case", after: "get_http_response", note: "Function" },
  { before: "DataLoader", modes: ["snake"], modeLabel: "snake_case", after: "data_loader", note: "Module name" },
  { before: "_internalCache", modes: ["snake"], modeLabel: "snake_case", after: "_internal_cache", note: "Leading underscore stays" },
  { before: "shopping cart", modes: ["pascal"], modeLabel: "PascalCase", after: "ShoppingCart", note: "Class" },
  { before: "HTTP server error", modes: ["pascal"], modeLabel: "PascalCase", after: "HttpServerError", note: "Change to HTTPServerError by hand" },
  { before: "max retry count", modes: ["snake", "upper"], modeLabel: "snake_case, then UPPERCASE", after: "MAX_RETRY_COUNT", note: "Constant" },
]

/** FAQ 5: the title case mode keeps underscores, so they are replaced with spaces first. */
export const PYTHON_LABEL = { name: "total_price", spaced: "total price", label: "Total Price" } as const

export const PYTHON_FAQS: GuideFaq[] = [
  {
    question: "Does Python use camelCase or snake_case?",
    answer:
      "Python uses snake_case for functions, methods and variables, as in get_user_name. PEP 8 allows mixedCase only where it is already the prevailing style, which mostly means older code. Class names use PascalCase, which PEP 8 calls CapWords.",
  },
  {
    question: "How should I name a Python file?",
    answer:
      "Use a short lowercase name, with underscores if they make it easier to read: data_loader.py. Do not use hyphens. Python cannot import a file called data-loader.py with a normal import statement, because a hyphen is not allowed in a name.",
  },
  {
    question: "Are Python naming conventions enforced?",
    answer:
      "No. Code that ignores PEP 8 still runs, and linters such as Pylint report the names that break the rules. Python itself acts on a few forms: it rewrites names like __name inside a class, and it rejects names that start with a digit.",
  },
  {
    question: "What does a double underscore mean in Python?",
    answer:
      "It depends on where it is. At the start only, as in __balance, Python adds the class name to the attribute to avoid clashes in subclasses. On both sides, as in __init__, it marks a special name that Python defines, and you should not invent new ones.",
  },
  {
    question: "How do I turn a variable name into a readable label?",
    answer:
      "Replace the underscores with spaces and convert to title case: total_price becomes Total Price. Python's own str.title() works for simple names but breaks words with apostrophes, so \"they're\" becomes \"They'Re\".",
    link: { anchor: "convert to title case", href: "/" },
  },
]
