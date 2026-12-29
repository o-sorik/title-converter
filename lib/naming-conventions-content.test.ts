import { describe, expect, test } from "vitest"

import { convert } from "./converters"
import { CASE_STYLE_ROWS, LANGUAGE_ROWS, LAYER_ROWS, NAMING_CONSTANT, NAMING_FAQS, NAMING_PHRASE } from "./naming-conventions-content"

describe("naming conventions hub examples", () => {
  test("the phrase in five styles is what the engine returns", () => {
    const { input } = NAMING_PHRASE
    expect(convert(input, "camel")).toBe(NAMING_PHRASE.camel)
    expect(convert(input, "pascal")).toBe(NAMING_PHRASE.pascal)
    expect(convert(input, "snake")).toBe(NAMING_PHRASE.snake)
    expect(convert(input, "kebab")).toBe(NAMING_PHRASE.kebab)
    expect(convert(convert(input, "snake"), "upper")).toBe(NAMING_PHRASE.screaming)
  })

  test("the constant takes snake_case, then UPPERCASE", () => {
    expect(convert(NAMING_CONSTANT.input, "snake")).toBe(NAMING_CONSTANT.snake)
    expect(convert(NAMING_CONSTANT.snake, "upper")).toBe(NAMING_CONSTANT.screaming)
  })

  test("every layer converts from the database column", () => {
    for (const { layer, name, mode } of LAYER_ROWS) expect(convert(NAMING_PHRASE.snake, mode), layer).toBe(name)
  })

  test("names quoted in the text and the FAQ", () => {
    expect(convert("get user name", "camel")).toBe("getUserName")
    expect(convert("get user name", "pascal")).toBe("GetUserName")
    expect(convert("get user name", "snake")).toBe("get_user_name")
    expect(convert("max retry count", "pascal")).toBe("MaxRetryCount")
    expect(convert("shopping cart", "camel")).toBe("shoppingCart")
    expect(convert("shopping cart", "pascal")).toBe("ShoppingCart")
    expect(convert("my-package", "snake")).toBe("my_package")
    const text = NAMING_FAQS.map((faq) => faq.answer).join(" ")
    for (const name of [NAMING_PHRASE.camel, NAMING_PHRASE.pascal, NAMING_PHRASE.snake, "ShoppingCart", "get_user_name", NAMING_CONSTANT.screaming]) {
      expect(text).toContain(name)
    }
  })
})

test("covers the five styles and the nine languages of the brief", () => {
  expect(CASE_STYLE_ROWS).toHaveLength(5)
  expect(LANGUAGE_ROWS.map((row) => row.language)).toEqual([
    "Python", "JavaScript", "TypeScript", "Java", "Kotlin", "C#", "Go", "Rust", "PHP",
  ])
})
