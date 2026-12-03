/**
 * Content for /upper-case-converter (batch 1 of the topical map, brief
 * docs/briefs/upper-case-converter.md in the strategy repo).
 *
 * Every example is kept as a literal so a reader sees what the page claims;
 * `upper-case-content.test.ts` asserts each one against the engine. Where the
 * engine differs from a language's own rules (Turkish, Greek), the page says
 * so, and the test pins both our output and the locale-aware one.
 * Claims about languages and specs come from the sources below only (F1–F8).
 */

export interface UpperExample {
  input: string
  output: string
}

export interface UpperSource {
  label: string
  href: string
}

export const UPPER_SOURCES = {
  mdnTextTransform: "https://developer.mozilla.org/en-US/docs/Web/CSS/text-transform",
  unicodeSpecialCasing: "https://www.unicode.org/Public/UCD/latest/ucd/SpecialCasing.txt",
  rechtschreibrat: "https://www.rechtschreibrat.com/DOX/rfdr_Regeln_2016_redigiert_2018.pdf",
  mdnToLocaleUpperCase: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLocaleUpperCase",
  rfc1855: "https://www.rfc-editor.org/rfc/rfc1855.txt",
  excelUpper: "https://support.microsoft.com/en-us/office/upper-function-c11f29b3-d1a3-4537-8df6-04d0049963d6",
  sheetsUpper: "https://support.google.com/docs/answer/3094219?hl=en",
  mdnToUpperCase: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toUpperCase",
} as const

/** What happens to the text. Subject = the text element. */
export const UPPER_STEPS: { change: string; why: string; source?: UpperSource }[] = [
  {
    change: "Every lowercase letter becomes a capital.",
    why: "hello world becomes HELLO WORLD, and letters that are already capitals stay as they are.",
  },
  {
    change: "Capitals inside words disappear into the rest.",
    why: "iPhone becomes IPHONE: the capital P no longer stands out, so the text cannot show where it was.",
  },
  {
    change: "Accented letters keep their accents.",
    why: "café becomes CAFÉ and naïve becomes NAÏVE, as French and Spanish expect.",
  },
  {
    change: "A few letters turn into two.",
    why: "straße becomes STRASSE and the ligature ﬁle becomes FILE, as the Unicode casing data maps them, so the text gets longer. Check it before you paste it into a field with a length limit",
    source: { label: "Unicode SpecialCasing", href: UPPER_SOURCES.unicodeSpecialCasing },
  },
  {
    change: "Digits, punctuation, emoji and line breaks stay.",
    why: "They have no capital form, so Don't stop! keeps its apostrophe and its exclamation mark.",
  },
]

export const UPPER_EXAMPLES = {
  // Intro
  phrase: { input: "hello world", output: "HELLO WORLD" },
  // Under the list of steps
  brand: { input: "iPhone 15 Pro", output: "IPHONE 15 PRO" },
  german: { input: "Straße café", output: "STRASSE CAFÉ" },
  emoji: { input: "Don't stop! 😀", output: "DON'T STOP! 😀" },
  // Steps, inline
  innerCapital: { input: "iPhone", output: "IPHONE" },
  accents: { input: "café", output: "CAFÉ" },
  diaeresis: { input: "naïve", output: "NAÏVE" },
  sharpS: { input: "straße", output: "STRASSE" },
  ligature: { input: "ﬁle", output: "FILE" },
  // Languages
  turkish: { input: "istanbul", output: "ISTANBUL" },
  greek: { input: "οδός", output: "ΟΔΌΣ" },
  // Use cases
  constant: { input: "max_retry_count", output: "MAX_RETRY_COUNT" },
} satisfies Record<string, UpperExample>

/** What the language's own rules give, checked with toLocaleUpperCase in the test. The engine does not do this. */
export const UPPER_LOCALE_RULES = {
  turkish: { input: "istanbul", locale: "tr", output: "İSTANBUL" },
  greek: { input: "οδός", locale: "el", output: "ΟΔΟΣ" },
}

/** Upper is one-way: different inputs collapse into one output. */
export const UPPER_ONE_WAY = {
  names: ["iPhone", "McDonald", "NASA", "nasa"],
  namesOutput: ["IPHONE", "MCDONALD", "NASA", "NASA"],
  sharpS: { input: "straße", upper: "STRASSE", lowerAgain: "strasse" },
}

/** The way back from text typed with caps lock: the sentence case mode keeps an acronym it knows. */
export const UPPER_BACK = {
  input: "I PRESSED CAPS LOCK AND NASA SAW IT.",
  sentence: "I pressed caps lock and NASA saw it.",
}

/** Constants in code: snake_case first, then uppercase. */
export const UPPER_CONSTANT_STEPS = {
  phrase: "max retry count",
  snake: "max_retry_count",
  upper: "MAX_RETRY_COUNT",
}

export interface UpperFaq {
  question: string
  /** Plain text: the same string feeds the FAQPage structured data. */
  answer: string
  /** A phrase of `answer` the page renders as a link. It must occur in the answer exactly once. */
  link?: { anchor: string; href: string }
}

export const UPPER_FAQS: UpperFaq[] = [
  {
    question: "What does all caps mean?",
    answer:
      "All caps means text written only in capital letters, LIKE THIS. It is the same as uppercase. In messages it reads as raised voice: netiquette guidelines from 1995 put it as \"UPPER CASE LOOKS AS IF YOU'RE SHOUTING.\"",
  },
  {
    question: "Is uppercase the same as capital letters?",
    answer:
      "Yes. Uppercase letters and capital letters are the same thing, and lowercase letters are the small ones. To capitalize only the first letter of the main words, as in a headline, use the title case converter instead.",
    link: { anchor: "title case converter", href: "/" },
  },
  {
    question: "Does uppercase change numbers or symbols?",
    answer:
      "No. Digits, punctuation and emoji stay as they are. A few letters do turn into two: the German ß becomes SS and the ligature ﬁ becomes FI, so straße becomes STRASSE and the text gets one character longer.",
  },
  {
    question: "How do I turn all caps back into normal text?",
    answer:
      "Convert it to sentence case: I PRESSED CAPS LOCK AND NASA SAW IT. becomes I pressed caps lock and NASA saw it. The sentence case mode keeps acronyms it knows, but names of people, places and brands come back in lowercase, so fix them by hand.",
  },
  {
    question: "Can I convert to uppercase in Excel or Google Sheets?",
    answer:
      "Yes. Both have an UPPER function: =UPPER(A2) returns the text of cell A2 in capitals. Google Sheets lists LOWER and PROPER next to it for lowercase and for a capital at the start of each word.",
  },
]
