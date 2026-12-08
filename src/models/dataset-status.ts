import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import {
  stateAwsIoTSiteWiseDatasetsApiSchema,
  type StateAwsIoTSiteWiseDatasetsApi,
} from "./state-aws-io-tsite-wise-datasets-api.js";

export type DatasetStatus = {
  /** The current status of the dataset. */
  state: StateAwsIoTSiteWiseDatasetsApi;
  error?: ErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetStatusSchema: Schema<DatasetStatus> = s.object<DatasetStatus>(
  {
    state: stateAwsIoTSiteWiseDatasetsApiSchema,
    error: s.optional(s.lazy(() => errorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
