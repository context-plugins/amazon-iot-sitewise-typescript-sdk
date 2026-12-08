import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The forwarding state for the given property. */
export const StateForwardingConfig = {
  Disabled: "DISABLED",
  Enabled: "ENABLED",
} as const;
export type StateForwardingConfig =
  | (typeof StateForwardingConfig)[keyof typeof StateForwardingConfig]
  | (string & {});

export const stateForwardingConfigSchema: EnumSchema<StateForwardingConfig> =
  s.enumOf<StateForwardingConfig>(StateForwardingConfig);
