import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current notification state. */
export const StatePropertyNotification = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type StatePropertyNotification =
  | (typeof StatePropertyNotification)[keyof typeof StatePropertyNotification]
  | (string & {});

export const statePropertyNotificationSchema: EnumSchema<StatePropertyNotification> =
  s.enumOf<StatePropertyNotification>(StatePropertyNotification);
