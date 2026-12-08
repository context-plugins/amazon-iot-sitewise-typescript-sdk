import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the dataset. */
export const StateAwsIoTSiteWiseDatasetsApi = {
  Creating: "CREATING",
  Active: "ACTIVE",
  Updating: "UPDATING",
  Deleting: "DELETING",
  Failed: "FAILED",
} as const;
export type StateAwsIoTSiteWiseDatasetsApi =
  | (typeof StateAwsIoTSiteWiseDatasetsApi)[keyof typeof StateAwsIoTSiteWiseDatasetsApi]
  | (string & {});

export const stateAwsIoTSiteWiseDatasetsApiSchema: EnumSchema<StateAwsIoTSiteWiseDatasetsApi> =
  s.enumOf<StateAwsIoTSiteWiseDatasetsApi>(StateAwsIoTSiteWiseDatasetsApi);
