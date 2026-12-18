/**
 * JLCPCB flexible PCB (FPC) finished thicknesses in mm, from
 * https://jlcpcb.com/capabilities/flex-pcb-capabilities ("FPC Finished
 * Thickness"). Thicknesses exclude stiffeners.
 */
export interface JlcFlexThicknesses {
  /** 1-layer FPC with 25 µm polyimide dielectric. */
  one_layer_thickness_options: readonly number[]
  /** 2-layer FPC with 25 µm polyimide dielectric. */
  two_layer_thickness_options: readonly number[]
  /** 4-layer FPC. */
  four_layer_thickness_options: readonly number[]
  /**
   * JLCPCB's standard 2-layer flex board, from
   * https://jlcpcb.com/resources/flexible-pcb ("Standard 0.11mm 2-layer
   * Flexible PCB").
   */
  standard_two_layer_thickness: number
}

export const jlcFlexThicknesses: JlcFlexThicknesses = {
  one_layer_thickness_options: [0.07, 0.11],
  two_layer_thickness_options: [0.11, 0.12, 0.2],
  four_layer_thickness_options: [0.2, 0.25, 0.3, 0.35, 0.4, 0.45],
  standard_two_layer_thickness: 0.11,
}
