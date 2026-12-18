import { expect, test } from "bun:test"
import { getJlcStackup } from "../lib/jlcpcb-stackups"

test("getJlcStackup tolerates IEEE-754 unit conversion float drift while rejecting unsupported thicknesses", () => {
  expect(getJlcStackup({ num_layers: 8, thickness: 1400 * 0.001 })?.name).toBe(
    "JLC08141H-1080",
  )
  expect(getJlcStackup({ num_layers: 8, thickness: 0.14 * 10 })?.name).toBe(
    "JLC08141H-1080",
  )
  expect(getJlcStackup({ num_layers: 4, thickness: 0.4 + 0.2 })?.name).toBe(
    "JLC04061H-2116",
  )
  expect(getJlcStackup({ num_layers: 4, thickness: 0.8 + 0.4 })?.name).toBe(
    "JLC04121H-7628",
  )
  expect(getJlcStackup({ num_layers: 4, thickness: 1.4 + 0.2 })?.name).toBe(
    "JLC04161H-3313",
  )
  expect(getJlcStackup({ num_layers: 6, thickness: 0.6 * 3 })?.name).toBe(
    "JLC06181H-7628",
  )

  expect(
    getJlcStackup({ num_layers: 4, thickness: 1.6 + 1e-6 }),
  ).toBeUndefined()
  expect(
    getJlcStackup({ num_layers: 4, thickness: Number.NaN }),
  ).toBeUndefined()
})
