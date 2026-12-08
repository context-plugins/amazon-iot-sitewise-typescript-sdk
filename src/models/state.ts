import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the asset model. */
export const State = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Propagating: "PROPAGATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
