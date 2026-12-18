import { expect, test } from "bun:test"
import { jlcFlexThicknesses } from "../index"

test("jlcFlexThicknesses matches JLCPCB's published FPC thicknesses", () => {
  expect(jlcFlexThicknesses).toMatchInlineSnapshot(`
    {
      "four_layer_thickness_options": [
        0.2,
        0.25,
        0.3,
        0.35,
        0.4,
        0.45,
      ],
      "one_layer_thickness_options": [
        0.07,
        0.11,
      ],
      "standard_two_layer_thickness": 0.11,
      "two_layer_thickness_options": [
        0.11,
        0.12,
        0.2,
      ],
    }
  `)
})
