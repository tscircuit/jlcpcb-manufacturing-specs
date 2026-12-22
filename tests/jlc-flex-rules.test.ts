import { expect, test } from "bun:test"
import { jlcFlexRules } from "../index"

test("jlcFlexRules has a default flex thickness for each layer count", () => {
  expect(jlcFlexRules).toMatchInlineSnapshot(`
    {
      "default_thickness_by_num_layers": {
        "1": 0.11,
        "2": 0.11,
        "4": 0.2,
      },
    }
  `)
})
