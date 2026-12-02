/**
 * Content for /pascal-case-converter (batch 1 of the topical map, brief
 * docs/briefs/pascal-case-converter.md in the strategy repo).
 *
 * Every example is kept as a literal so a reader sees what the page claims;
 * `pascal-case-content.test.ts` asserts each one against the engine.
 * Claims about languages and style guides come from the sources below
 * only (F1–F17 in the brief). The general acronym rules for camelCase live
 * on /camel-case-converter; this page covers where PascalCase differs.
 */

export interface PascalExample {
  input: string
  output: string
}

export interface PascalSource {
  label: string
  href: string
}

export const PASCAL_SOURCES = {
  mdnCamel: "https://developer.mozilla.org/en-US/docs/Glossary/Camel_case",
  mdnIdentifiers: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Lexical_grammar#identifiers",
  googleJsCamel: "https://google.github.io/styleguide/jsguide.html#naming-camel-case-defined",
  googleJsClasses: "https://google.github.io/styleguide/jsguide.html#naming-class-names",
  googleJava: "https://google.github.io/styleguide/javaguide.html#s5.3-camel-case",
  googleJavaClasses: "https://google.github.io/styleguide/javaguide.html#s5.2.2-class-names",
  googleTs: "https://google.github.io/styleguide/tsguide.html#naming-rules-by-identifier-type",
  dotnetCapitalization: "https://learn.microsoft.com/en-us/dotnet/standard/design-guidelines/capitalization-conventions",
  csharpIdentifiers: "https://learn.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/identifier-names",
  pep8: "https://peps.python.org/pep-0008/#descriptive-naming-styles",
  pythonIdentifiers: "https://docs.python.org/3/reference/lexical_analysis.html#identifiers",
  kotlin: "https://kotlinlang.org/docs/coding-conventions.html#naming-rules",
  rust: "https://rust-lang.github.io/api-guidelines/naming.html",
  swift: "https://www.swift.org/documentation/api-design-guidelines/#follow-case-conventions",
  dart: "https://dart.dev/effective-dart/style#do-name-types-using-uppercamelcase",
  react: "https://react.dev/learn/your-first-component",
  go: "https://go.dev/doc/effective_go#names",
  massGov: "https://www.mass.gov/info-details/social-media-post-accessibility",
  cuny: "https://guides.cuny.edu/accessibility/hashtags",
} as const

/** What happens to the text, in the order of the engine's rules. Subject = the text element. */
export const PASCAL_STEPS: { change: string; why: string; source?: PascalSource }[] = [
  {
    change: "Spaces, hyphens, underscores and dots disappear.",
    why: "Each of them marks a word boundary, so user-first-name, user_first_name and user.first.name all become UserFirstName.",
  },
  {
    change: "Every word starts with a capital, the first one too.",
    why: "user first name becomes UserFirstName. The capital at the start is the only thing that sets PascalCase apart from camelCase, where the same phrase gives userFirstName.",
  },
  {
    change: "The rest of each word becomes lowercase.",
    why: "MAX_RETRY_COUNT becomes MaxRetryCount, because the capital at the start of a word is the only mark of where it begins.",
  },
  {
    change: "A run of capitals becomes one word.",
    why: "HTTPServer becomes HttpServer: HTTP is read as one word, and only the last capital of the run, the one a lowercase letter follows, opens the next word.",
  },
  {
    change: "A plural acronym stays one word.",
    why: "getURLs becomes GetUrls, not GetUrLs: a lowercase s after a run of capitals is read as a plural, not as the start of a word.",
  },
  {
    change: "Digits stay attached to their word.",
    why: "A digit has no capital, so it cannot mark a new word: md5 hash becomes Md5Hash.",
  },
  {
    change: "An underscore separates two numbers in a row.",
    why: "version 2.5 becomes Version2_5, because Version25 would read as twenty-five. Google's Java guide asks for underscores between adjacent numbers, \"since numbers do not have upper and lower case variants\"",
    source: { label: "Google Java Style", href: PASCAL_SOURCES.googleJava },
  },
  {
    change: "Apostrophes are dropped without splitting the word.",
    why: "Don't Stop becomes DontStop, not DonTStop, as Google's guide says to \"remove any apostrophes\"",
    source: { label: "Google JavaScript Style", href: PASCAL_SOURCES.googleJsCamel },
  },
  {
    change: "Other symbols are removed.",
    why: "C++ & C# becomes CC, so spell out names whose symbols carry the meaning before you convert them.",
  },
]

export const PASCAL_EXAMPLES = {
  // Intro
  phrase: { input: "user profile card", output: "UserProfileCard" },
  acronym: { input: "HTTPServer", output: "HttpServer" },
  // Under the list of steps
  acronymInside: { input: "getHTTPResponseCode", output: "GetHttpResponseCode" },
  snake: { input: "user_profile_card", output: "UserProfileCard" },
  mixed: { input: "Don't Stop: Café 2.5", output: "DontStopCafé2_5" },
  // Acronyms
  googleXml: { input: "XML HTTP request", output: "XmlHttpRequest" },
  googleXmlJoined: { input: "XMLHttpRequest", output: "XmlHttpRequest" },
  rustUuid: { input: "UUID generator", output: "UuidGenerator" },
  dotnetHtml: { input: "HTML tag", output: "HtmlTag" },
  kotlinXml: { input: "XML formatter", output: "XmlFormatter" },
  twoLetter: { input: "IO stream", output: "IoStream" },
  pep8Error: { input: "HTTP server error", output: "HttpServerError" },
  // Honest limits
  brandPhone: { input: "iPhone 15 Pro", output: "IPhone15Pro" },
  brandIos: { input: "iOS app", output: "IOsApp" },
  brandEbay: { input: "eBay store", output: "EBayStore" },
  digitFirst: { input: "2nd place", output: "2ndPlace" },
  symbols: { input: "C++ & C#", output: "CC" },
  underscore: { input: "_privateValue", output: "PrivateValue" },
  accents: { input: "Café Résumé", output: "CaféRésumé" },
  // Use cases
  component: { input: "my component", output: "MyComponent" },
  goExported: { input: "owner", output: "Owner" },
  hashtag: { input: "fourth of july", output: "FourthOfJuly" },
} satisfies Record<string, PascalExample>

/** The neighbours the italic section bridges to, each produced by its own mode from the same phrase. */
export const PASCAL_NEIGHBOURS = {
  camel: { input: "user profile card", output: "userProfileCard" },
  snake: { input: "user profile card", output: "user_profile_card" },
  kebab: { input: "user profile card", output: "user-profile-card" },
}

/** FAQ: the title case mode keeps a PascalCase name whole, so it goes through snake_case first. */
export const PASCAL_BACK_TO_WORDS = {
  whole: { input: "UserFirstName", output: "UserFirstName" },
  snake: { input: "UserFirstName", output: "user_first_name" },
  spaced: { input: "user first name", output: "User First Name" },
}

export interface PascalFaq {
  question: string
  /** Plain text: the same string feeds the FAQPage structured data. */
  answer: string
  /** A phrase of `answer` the page renders as a link. It must occur in the answer exactly once. */
  link?: { anchor: string; href: string }
}

export const PASCAL_FAQS: PascalFaq[] = [
  {
    question: "What is Pascal case?",
    answer:
      "Pascal case writes a phrase without spaces and starts every word with a capital, the first one too, as in UserProfileCard. MDN calls it \"upper camel case or Pascal case.\" It is the usual format for class and type names in C#, Java, TypeScript, Kotlin, Swift and Dart, and for React components.",
  },
  {
    question: "Is PascalCase the same as upper camel case?",
    answer:
      "Yes. Kotlin and Dart call it upper camel case, Google's style guides write UpperCamelCase, and Python's style guide calls it CapWords. All of them mean a name where every word, the first one included, starts with a capital.",
  },
  {
    question: "Is it HttpServer or HTTPServer in PascalCase?",
    answer:
      "It depends on the style guide. Google's guides and Rust treat an acronym as a word, so HttpServer, and this converter does the same. Python's style guide says \"HTTPServerError is better than HttpServerError\", and .NET and Kotlin keep a two-letter acronym in capitals, as in IOStream. Follow the guide your codebase uses.",
  },
  {
    question: "Should a hashtag use PascalCase or camelCase?",
    answer:
      "Either works. The Massachusetts state guide on accessible posts says to format multi-word hashtags in camelCase or PascalCase, because a capital at the start of each word lets a screen reader read the words separately. Written as #FourthOfJuly, the tag is read as three words, not one.",
  },
  {
    question: "How do I turn PascalCase back into words?",
    answer:
      "The title case mode keeps a PascalCase name as one word, so UserFirstName stays UserFirstName. Split it first: the snake_case mode turns UserFirstName into user_first_name. Replace the underscores with spaces and convert to title case, and user first name becomes User First Name.",
    link: { anchor: "convert to title case", href: "/" },
  },
]
