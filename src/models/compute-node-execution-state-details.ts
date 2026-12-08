import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeAwsIoTSiteWiseExecutionsApiSchema,
  type CodeAwsIoTSiteWiseExecutionsApi,
} from "./code-aws-io-tsite-wise-executions-api.js";
import { detailedPipelineErrorSchema, type DetailedPipelineError } from "./detailed-pipeline-error.js";

export type ComputeNodeExecutionStateDetails = {
  /** Classification of the failure. */
  code: CodeAwsIoTSiteWiseExecutionsApi;
  /** Human-readable description of why the compute node failed. */
  message: string;
  /** Detailed error entries to help diagnose the failure. */
  details?: DetailedPipelineError[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computeNodeExecutionStateDetailsSchema: Schema<ComputeNodeExecutionStateDetails> =
  s.object<ComputeNodeExecutionStateDetails>(
    {
      code: codeAwsIoTSiteWiseExecutionsApiSchema,
      message: s.string(),
      details: s.optional(s.array(s.lazy(() => detailedPipelineErrorSchema))),
    },
    { additionalProperties: s.json() },
  );
