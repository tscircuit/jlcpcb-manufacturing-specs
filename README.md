# jlcpcb-manufacturing-specs

Typed JLCPCB manufacturing tolerances for `tscircuit` and `circuit-json`.

This package exports reusable tolerance maps keyed by `PcbBoard` constraint
fields so board rules can be applied consistently in code.

The properties of JLCPCB are referenced from:
https://jlcpcb.com/capabilities/pcb-capabilities

## Install

Install directly from GitHub with Bun:

```bash
bun add github:tscircuit/jlcpcb-manufacturing-specs
```

## Exports

- `jlcMinTolerances`: minimum manufacturing tolerances
- `jlcPreferredTolerances`: more conservative preferred tolerances
- `JlcToleranceMap`: partial map of `PcbBoard` tolerance keys to numeric values
- `jlcPanelRules`: panelization rules (mouse bites, breakaway tabs, board spacing, tooling edges)
- `jlcBgaRules`: BGA pad requirements in millimeters
- `jlcFlexThicknesses`: flex PCB (FPC) finished thicknesses in millimeters

## Usage

```ts
import {
  jlcMinTolerances,
  jlcPreferredTolerances,
  type JlcToleranceMap,
} from "@tscircuit/jlcpcb-manufacturing-specs"

const boardRules: JlcToleranceMap = {
  ...jlcPreferredTolerances,
  min_trace_width: jlcMinTolerances.min_trace_width,
}
```

Use `jlcMinTolerances` when you need the manufacturing floor, and
`jlcPreferredTolerances` when you want safer defaults for new board designs.

## BGA pads

JLCPCB manufacturing feedback specifies a minimum BGA pad width of **0.25 mm**.
For circular BGA pads, this is the pad diameter. BGA pads smaller than 0.25 mm
in the design files do not meet this requirement.

```ts
import { jlcBgaRules } from "@tscircuit/jlcpcb-manufacturing-specs"

const minBgaPadWidth = jlcBgaRules.min_bga_pad_width // 0.25 mm
```

## Flex PCB thickness

JLCPCB's standard 2-layer flex board is **0.11 mm** thick. The finished
thickness options for flex boards with the standard 25 µm polyimide dielectric
are 0.07 or 0.11 mm for 1 layer and 0.11, 0.12 or 0.2 mm for 2 layers. 4-layer
flex is 0.2 to 0.45 mm. These exclude stiffeners.

```ts
import { jlcFlexThicknesses } from "@tscircuit/jlcpcb-manufacturing-specs"

const thickness = jlcFlexThicknesses.standard_two_layer_thickness // 0.11 mm
```

## Soldermask over copper

Each covered preset declares `soldermask: jlcMask`. Its first and last
layers are soldermask. Select copper by `layer_type` instead of position.
Nominal board thickness is unchanged. Presets without a mask entry leave it unknown.

The [JLCPCB impedance calculator](https://jlcpcb.com/help/article/user-guide-to-the-jlcpcb-impedance-calculator)
uses 0.01524 mm (0.6 mil) above copper and relative permittivity 3.8.
These are calculator values. The planar stack omits the thicker mask
between traces. Loss, test frequency and copper roughness remain unspecified.
