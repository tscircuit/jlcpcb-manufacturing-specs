/** JLCPCB flexible PCB (FPC) rules in mm. Thicknesses exclude stiffeners. */
export interface JlcFlexRules {
  /**
   * Finished thickness to use when a flex board doesn't specify one, keyed by
   * number of copper layers. Each value is an option listed under "FPC Finished
   * Thickness" on https://jlcpcb.com/capabilities/flex-pcb-capabilities
   *
   * - 1 and 2 layers: 0.11, JLCPCB's standard 2-layer flex thickness
   *   (https://jlcpcb.com/resources/flexible-pcb), also offered for 1 layer.
   * - 4 layers: 0.2, the thinnest 4-layer option.
   */
  default_thickness_by_num_layers: Readonly<Record<1 | 2 | 4, number>>
}

export const jlcFlexRules: JlcFlexRules = {
  default_thickness_by_num_layers: { 1: 0.11, 2: 0.11, 4: 0.2 },
}
