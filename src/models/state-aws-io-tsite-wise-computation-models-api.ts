import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current state of the computation model. */
export const StateAwsIoTSiteWiseComputationModelsApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StateAwsIoTSiteWiseComputationModelsApi =
  | (typeof StateAwsIoTSiteWiseComputationModelsApi)[keyof typeof StateAwsIoTSiteWiseComputationModelsApi]
  | (string & {});

export const stateAwsIoTSiteWiseComputationModelsApiSchema: EnumSchema<StateAwsIoTSiteWiseComputationModelsApi> =
  s.enumOf<StateAwsIoTSiteWiseComputationModelsApi>(StateAwsIoTSiteWiseComputationModelsApi);
