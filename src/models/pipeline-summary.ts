import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";

export type PipelineSummary = {
  /** The name of the pipeline. */
  pipelineName: string;
  /** The description of the pipeline. */
  description?: string;
  /** The ARN of the pipeline. */
  pipelineArn: string;
  /** The version of the pipeline. */
  version: string;
  status: ResourceStatus;
  /** The time the pipeline was created, in Unix epoch time. */
  createdAt: Date;
  /** The time the pipeline was last updated, in Unix epoch time. */
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pipelineSummarySchema: Schema<PipelineSummary> = s.object<PipelineSummary>(
  {
    pipelineName: s.string(),
    description: s.optional(s.string()),
    pipelineArn: s.string(),
    version: s.string(),
    status: resourceStatusSchema,
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
