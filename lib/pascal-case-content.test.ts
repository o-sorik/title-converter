import { describe, expect, test } from "vitest"

import {
  PASCAL_BACK_TO_WORDS,
  PASCAL_EXAMPLES,
  PASCAL_FAQS,
  PASCAL_NEIGHBOURS,
  PASCAL_STEPS,
} from "./pascal-case-content"
import { CONVERTER_ANCHORS } from "./converter-anchors"
import { convert } from "./converters"
import { SEO_CONFIG } from "./seo-config"

describe("PascalCase converter examples", () => {
  test("every documented output matches the engine", () => {
    for (const [id, example] of Object.entries(PASCAL_EXAMPLES)) {
      expect(convert(example.input, "pascal"), id).toBe(example.output)
    }
  })

  // The brief's engine table (docs/briefs/pascal-case-converter.md), with the values after decision P1.
  test("the rows of the brief's engine table", () => {
    const rows: [string, string][] = [
      ["user first name", "UserFirstName"],
      ["user_first_name", "UserFirstName"],
      ["user-first-name", "UserFirstName"],
      ["userFirstName", "UserFirstName"],
      ["HTTPServer", "HttpServer"],
      ["XMLHttpRequest", "XmlHttpRequest"],
      ["XML HTTP request", "XmlHttpRequest"],
      ["new customer ID", "NewCustomerId"],
      ["userID", "UserId"],
      ["getHTTPResponseCode", "GetHttpResponseCode"],
      ["getURLs", "GetUrls"],
      ["DVDs and CDs", "DvdsAndCds"],
      ["my component", "MyComponent"],
      ["user profile card", "UserProfileCard"],
      ["html parser", "HtmlParser"],
      ["fourth of july", "FourthOfJuly"],
      ["IOStream", "IoStream"],
      ["IO stream", "IoStream"],
      ["HTTPServerError", "HttpServerError"],
      ["version 2.5", "Version2_5"],
      ["Guava 33.4.6", "Guava33_4_6"],
      ["rgb 255 0 0", "Rgb255_0_0"],
      ["iPhone 15 Pro", "IPhone15Pro"],
      ["iOS app", "IOsApp"],
      ["eBay store", "EBayStore"],
      ["OAuth2 client", "OAuth2Client"],
      ["2nd place", "2ndPlace"],
      ["404 page", "404Page"],
      ["_privateValue", "PrivateValue"],
      ["C++ & C#", "CC"],
      ["Don't Stop", "DontStop"],
      ["Café Résumé", "CaféRésumé"],
      ["first name\nlast name", "FirstNameLastName"],
    ]
    for (const [input, output] of rows) expect(convert(input, "pascal"), input).toBe(output)
  })

  // The list of steps quotes these outputs inline. If the engine changes, the copy must too.
  test("inline examples in the steps are what the engine does", () => {
    const inline: [string, string][] = [
      ["user-first-name", "UserFirstName"],
      ["user_first_name", "UserFirstName"],
      ["user.first.name", "UserFirstName"],
      ["user first name", "UserFirstName"],
      ["MAX_RETRY_COUNT", "MaxRetryCount"],
      ["HTTPServer", "HttpServer"],
      ["getURLs", "GetUrls"],
      ["md5 hash", "Md5Hash"],
      ["version 2.5", "Version2_5"],
      ["Don't Stop", "DontStop"],
      ["C++ & C#", "CC"],
    ]
    const copy = PASCAL_STEPS.map(({ why }) => why).join(" ")
    for (const [input, output] of inline) {
      expect(convert(input, "pascal"), input).toBe(output)
      expect(copy).toContain(input)
      expect(copy).toContain(output)
    }
    // Step 2 contrasts the same phrase in camelCase.
    expect(copy).toContain(convert("user first name", "camel"))
    expect(copy).not.toContain("—")
  })

  test("the bridge to camelCase, snake_case and kebab-case uses each mode's real output", () => {
    expect(convert(PASCAL_NEIGHBOURS.camel.input, "camel")).toBe(PASCAL_NEIGHBOURS.camel.output)
    expect(convert(PASCAL_NEIGHBOURS.snake.input, "snake")).toBe(PASCAL_NEIGHBOURS.snake.output)
    expect(convert(PASCAL_NEIGHBOURS.kebab.input, "kebab")).toBe(PASCAL_NEIGHBOURS.kebab.output)
  })

  test("the FAQ about turning PascalCase back into words shows each mode as it is", () => {
    const { whole, snake, spaced } = PASCAL_BACK_TO_WORDS
    expect(convert(whole.input, "title")).toBe(whole.output)
    expect(convert(snake.input, "snake")).toBe(snake.output)
    expect(convert(spaced.input, "title")).toBe(spaced.output)
    const answer = PASCAL_FAQS.find((faq) => faq.question.includes("back into words"))!.answer
    for (const text of [whole.input, snake.output, spaced.input, spaced.output]) expect(answer).toContain(text)
  })

  test("FAQ answers quote the engine's real outputs", () => {
    const text = PASCAL_FAQS.map((faq) => faq.answer).join(" ")
    expect(text).toContain(convert("user profile card", "pascal"))
    expect(text).toContain(convert("HTTPServer", "pascal"))
    expect(text).toContain(convert("fourth of july", "pascal"))
  })
})

describe("PascalCase converter copy", () => {
  test("lists nine steps, as the heading vector does after P1", () => {
    expect(PASCAL_STEPS).toHaveLength(9)
  })

  test("the page config's FAQ is the guide's FAQ, so structured data mirrors the page", () => {
    expect(SEO_CONFIG["pascal-case-converter"].faqs).toBe(PASCAL_FAQS)
    expect(SEO_CONFIG["pascal-case-converter"].mode).toBe("pascal")
    expect(PASCAL_FAQS).toHaveLength(5)
  })

  test("exactly one FAQ links out, to the converter, with an anchor from the pool", () => {
    const linked = PASCAL_FAQS.filter((faq) => faq.link)
    expect(linked).toHaveLength(1)
    const { answer, link } = linked[0]
    expect(link!.href).toBe("/")
    expect(CONVERTER_ANCHORS as readonly string[]).toContain(link!.anchor)
    expect(answer.split(link!.anchor)).toHaveLength(2)
  })

  test("title and H1 follow the brief, with an en dash", () => {
    const config = SEO_CONFIG["pascal-case-converter"]
    expect(config.title).toBe("PascalCase Converter – Text to PascalCase")
    expect(config.h1).toBe("PascalCase Converter")
    expect(config.title).not.toContain("—")
    for (const faq of PASCAL_FAQS) expect(faq.answer).not.toContain("—")
  })

  // The camelCase page links here with "PascalCase converter"; it must stay the H1.
  test("the H1 matches the anchor the camelCase page uses", () => {
    expect(SEO_CONFIG["pascal-case-converter"].h1.toLowerCase()).toBe("pascalcase converter")
  })

  test("the language Pascal is not mentioned", () => {
    const text = [...PASCAL_STEPS.map((s) => s.why), ...PASCAL_FAQS.map((f) => f.answer)].join(" ")
    expect(text).not.toMatch(/Pascal (language|programming)|Delphi|Wirth/)
  })
})
