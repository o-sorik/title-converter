import { describe, expect, test } from "vitest"

import { convert } from "./converters"
import { PYTHON_CONVERSIONS, PYTHON_FAQS, PYTHON_LABEL, PYTHON_NAME_ROWS } from "./python-naming-content"

describe("Python naming guide examples", () => {
  test("every before/after row is what the engine returns", () => {
    expect(PYTHON_CONVERSIONS).toHaveLength(7)
    for (const { before, modes, after } of PYTHON_CONVERSIONS) {
      expect(modes.reduce((text, mode) => convert(text, mode), before), before).toBe(after)
    }
  })

  test("the acronym row still needs the hand fix the page describes", () => {
    const row = PYTHON_CONVERSIONS.find(({ before }) => before === "HTTP server error")!
    expect(row.after).not.toBe("HTTPServerError")
    expect(row.note).toContain("HTTPServerError")
  })

  test("the label FAQ shows real output, and why the underscores go first", () => {
    expect(PYTHON_LABEL.name.replaceAll("_", " ")).toBe(PYTHON_LABEL.spaced)
    expect(convert(PYTHON_LABEL.spaced, "title")).toBe(PYTHON_LABEL.label)
    expect(convert(PYTHON_LABEL.name, "title")).not.toBe(PYTHON_LABEL.label)
    const answer = PYTHON_FAQS.find((faq) => faq.question.includes("readable label"))!.answer
    expect(answer).toContain(PYTHON_LABEL.name)
    expect(answer).toContain(PYTHON_LABEL.label)
  })

  test("the table covers the nine kinds of name in the brief", () => {
    expect(PYTHON_NAME_ROWS).toHaveLength(9)
  })
})
