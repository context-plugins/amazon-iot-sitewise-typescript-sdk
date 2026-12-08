import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the asset. */
export const StateAssetStatus = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StateAssetStatus = (typeof StateAssetStatus)[keyof typeof StateAssetStatus] | (string & {});

export const stateAssetStatusSchema: EnumSchema<StateAssetStatus> =
  s.enumOf<StateAssetStatus>(StateAssetStatus);
