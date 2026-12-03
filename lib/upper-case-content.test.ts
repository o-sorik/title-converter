import { describe, expect, test } from "vitest"

import {
  UPPER_BACK,
  UPPER_CONSTANT_STEPS,
  UPPER_EXAMPLES,
  UPPER_FAQS,
  UPPER_LOCALE_RULES,
  UPPER_ONE_WAY,
  UPPER_STEPS,
} from "./upper-case-content"
import { CONVERTER_ANCHORS } from "./converter-anchors"
import { convert } from "./converters"
import { SEO_CONFIG } from "./seo-config"

describe("Uppercase converter examples", () => {
  test("every documented output matches the engine", () => {
    for (const [id, example] of Object.entries(UPPER_EXAMPLES)) {
      expect(convert(example.input, "upper"), id).toBe(example.output)
    }
  })

  // The brief's engine table (docs/briefs/upper-case-converter.md, "Що движок робить зараз").
  test("the rows of the brief's engine table", () => {
    const rows: [string, string][] = [
      ["Hello World", "HELLO WORLD"],
      ["don't stop", "DON'T STOP"],
      ["123 abc-def_ghi", "123 ABC-DEF_GHI"],
      ["café résumé naïve", "CAFÉ RÉSUMÉ NAÏVE"],
      ["emoji 😀 ok", "EMOJI 😀 OK"],
      ["first line\nsecond line", "FIRST LINE\nSECOND LINE"],
      ["straße", "STRASSE"],
      ["Maße", "MASSE"],
      ["ﬁle ﬂow", "FILE FLOW"],
      ["ŉ", "ʼN"],
      ["istanbul", "ISTANBUL"],
      ["οδός σοφός Αθήνα", "ΟΔΌΣ ΣΟΦΌΣ ΑΘΉΝΑ"],
      ["iPhone eBay McDonald", "IPHONE EBAY MCDONALD"],
    ]
    for (const [input, output] of rows) expect(convert(input, "upper"), input).toBe(output)
  })

  test("a few letters turn into two, so the text gets longer", () => {
    expect(convert("straße", "upper").length).toBe("straße".length + 1)
    expect(convert("ﬁle", "upper").length).toBe("ﬁle".length + 1)
  })

  // The page says where the engine differs from the language's rules. Pin both sides,
  // so the copy changes if the engine ever learns locales.
  test("Turkish and Greek: the engine output and the language rule differ, as the page says", () => {
    for (const rule of Object.values(UPPER_LOCALE_RULES)) {
      expect(rule.input.toLocaleUpperCase(rule.locale)).toBe(rule.output)
      expect(convert(rule.input, "upper")).not.toBe(rule.output)
    }
    expect(convert(UPPER_LOCALE_RULES.turkish.input, "upper")).toBe(UPPER_EXAMPLES.turkish.output)
    expect(convert(UPPER_LOCALE_RULES.greek.input, "upper")).toBe(UPPER_EXAMPLES.greek.output)
  })

  test("uppercase is one-way, as the page says", () => {
    const { names, namesOutput, sharpS } = UPPER_ONE_WAY
    expect(names.map((name) => convert(name, "upper"))).toEqual([...namesOutput.slice(0, 3), namesOutput[3]])
    expect(convert(sharpS.input, "upper")).toBe(sharpS.upper)
    expect(convert(sharpS.upper, "lower")).toBe(sharpS.lowerAgain)
  })

  test("the way back from caps lock is what the sentence case mode does", () => {
    expect(convert(UPPER_BACK.input, "sentence")).toBe(UPPER_BACK.sentence)
    const answer = UPPER_FAQS.find((faq) => faq.question.includes("back into normal text"))!.answer
    expect(answer).toContain(UPPER_BACK.input)
    expect(answer).toContain(UPPER_BACK.sentence)
  })

  test("constants are made in two steps: snake_case, then uppercase", () => {
    const { phrase, snake, upper } = UPPER_CONSTANT_STEPS
    expect(convert(phrase, "snake")).toBe(snake)
    expect(convert(snake, "upper")).toBe(upper)
  })

  // The list of steps quotes these outputs inline. If the engine changes, the copy must too.
  test("inline examples in the steps are what the engine does", () => {
    const inline: [string, string][] = [
      ["hello world", "HELLO WORLD"],
      ["iPhone", "IPHONE"],
      ["café", "CAFÉ"],
      ["naïve", "NAÏVE"],
      ["straße", "STRASSE"],
      ["ﬁle", "FILE"],
      ["Don't stop!", "DON'T STOP!"],
    ]
    const copy = UPPER_STEPS.map(({ why }) => why).join(" ")
    for (const [input, output] of inline) {
      expect(convert(input, "upper"), input).toBe(output)
      expect(copy).toContain(input)
      if (input !== "Don't stop!") expect(copy).toContain(output)
    }
    expect(copy).not.toContain("—")
  })

  test("FAQ answers quote the engine's real outputs", () => {
    const text = UPPER_FAQS.map((faq) => faq.answer).join(" ")
    expect(text).toContain(convert("straße", "upper"))
    expect(text).toContain(convert("ß", "upper"))
    expect(text).toContain(convert("ﬁ", "upper"))
  })
})

describe("Uppercase converter copy", () => {
  test("lists five steps, as the heading vector does", () => {
    expect(UPPER_STEPS).toHaveLength(5)
  })

  test("the page config's FAQ is the guide's FAQ, so structured data mirrors the page", () => {
    expect(SEO_CONFIG["upper-case-converter"].faqs).toBe(UPPER_FAQS)
    expect(SEO_CONFIG["upper-case-converter"].mode).toBe("upper")
    expect(UPPER_FAQS).toHaveLength(5)
  })

  test("exactly one FAQ links out, to the converter, with an anchor from the pool", () => {
    const linked = UPPER_FAQS.filter((faq) => faq.link)
    expect(linked).toHaveLength(1)
    const { answer, link } = linked[0]
    expect(link!.href).toBe("/")
    expect(CONVERTER_ANCHORS as readonly string[]).toContain(link!.anchor)
    expect(answer.split(link!.anchor)).toHaveLength(2)
  })

  test("title, H1 and meta follow the brief, with an en dash", () => {
    const config = SEO_CONFIG["upper-case-converter"]
    expect(config.title).toBe("Uppercase Converter – Text to ALL CAPS")
    expect(config.h1).toBe("Uppercase Converter")
    expect(config.description.length).toBeLessThanOrEqual(160)
    expect(config.content.exampleOutput).toBe(convert(config.content.exampleInput, "upper"))
    for (const text of [config.title, config.description, config.subtitle ?? "", config.content.intro]) {
      expect(text).not.toContain("—")
    }
    for (const faq of UPPER_FAQS) expect(faq.answer).not.toContain("—")
  })

  // U3: the old registry promise. The converter has no way back to the original casing.
  test("the page does not promise to restore the original casing", () => {
    const config = SEO_CONFIG["upper-case-converter"]
    const text = [config.description, config.content.intro, ...UPPER_FAQS.map((f) => f.answer)].join(" ")
    expect(text).not.toMatch(/without losing the original casing|back again/i)
  })
})
