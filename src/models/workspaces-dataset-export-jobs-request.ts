import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportErrorReportLocationSchema,
  type ExportErrorReportLocation,
} from "./export-error-report-location.js";
import { processingInputSchema, type ProcessingInput } from "./processing-input.js";

export type WorkspacesDatasetExportJobsRequest = {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * The AWS SDKs and CLI populate this automatically.
   */
  clientToken?: string;
  /** The S3 URI where output clips will be written. */
  destinationS3Uri: string;
  /** Exactly one member is set. */
  input: ProcessingInput;
  /**
   * An optional name for the export job. When omitted, one will be created based on type of job and
   * start time.
   */
  jobName?: string;
  errorReportLocation: ExportErrorReportLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspacesDatasetExportJobsRequestSchema: Schema<WorkspacesDatasetExportJobsRequest> =
  s.object<WorkspacesDatasetExportJobsRequest>(
    {
      clientToken: s.optional(s.string()),
      destinationS3Uri: s.string(),
      input: processingInputSchema,
      jobName: s.optional(s.string()),
      errorReportLocation: exportErrorReportLocationSchema,
    },
    { additionalProperties: s.json() },
  );
