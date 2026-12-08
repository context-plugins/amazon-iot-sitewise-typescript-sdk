import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateDatasetExportJobResponse = {
  /** The unique identifier for the dataset export job. */
  jobId: string;
  /** The name of the workspace in which the dataset export job was created. */
  workspaceName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDatasetExportJobResponseSchema: Schema<CreateDatasetExportJobResponse> =
  s.object<CreateDatasetExportJobResponse>(
    {
      jobId: s.string(),
      workspaceName: s.string(),
    },
    { additionalProperties: s.json() },
  );
