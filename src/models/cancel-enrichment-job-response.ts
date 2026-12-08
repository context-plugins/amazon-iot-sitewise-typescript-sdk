import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsIoTSiteWiseCancelApiSchema,
  type StatusAwsIoTSiteWiseCancelApi,
} from "./status-aws-io-tsite-wise-cancel-api.js";

export type CancelEnrichmentJobResponse = {
  /** The unique identifier of the cancelled enrichment job. */
  jobId: string;
  /**
   * The status of the enrichment job after cancellation. This will be CANCELLED, indicating the job
   * was successfully cancelled or was already in CANCELLED state (idempotent behavior).
   */
  status: StatusAwsIoTSiteWiseCancelApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelEnrichmentJobResponseSchema: Schema<CancelEnrichmentJobResponse> =
  s.object<CancelEnrichmentJobResponse>(
    {
      jobId: s.string(),
      status: statusAwsIoTSiteWiseCancelApiSchema,
    },
    { additionalProperties: s.json() },
  );
