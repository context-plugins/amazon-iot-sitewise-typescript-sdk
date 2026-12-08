import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the asset model. */
export const StateAssetModelStatus = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Propagating: "PROPAGATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StateAssetModelStatus =
  | (typeof StateAssetModelStatus)[keyof typeof StateAssetModelStatus]
  | (string & {});

export const stateAssetModelStatusSchema: EnumSchema<StateAssetModelStatus> =
  s.enumOf<StateAssetModelStatus>(StateAssetModelStatus);
