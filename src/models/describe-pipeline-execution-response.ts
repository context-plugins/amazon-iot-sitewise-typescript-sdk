import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computeNodeExecutionDetailsSchema,
  type ComputeNodeExecutionDetails,
} from "./compute-node-execution-details.js";
import {
  executionEnvironmentVariablesSchema,
  type ExecutionEnvironmentVariables,
} from "./execution-environment-variables.js";
import { mountOverridesSchema, type MountOverrides } from "./mount-overrides.js";
import { pipelineExecutionStatusSchema, type PipelineExecutionStatus } from "./pipeline-execution-status.js";

export type DescribePipelineExecutionResponse = {
  /** The unique identifier of the pipeline execution. */
  pipelineExecutionId: string;
  /** The name of the pipeline. */
  pipelineName: string;
  /** The name of the workspace. */
  workspaceName: string;
  /** The pipeline version this execution ran against. */
  pipelineVersion: string;
  status: PipelineExecutionStatus;
  /** The time the pipeline execution started, in Unix epoch time. */
  startTime?: string;
  /** The time the pipeline execution completed, in Unix epoch time. */
  endTime?: string;
  requestEnvironmentVariables: ExecutionEnvironmentVariables;
  requestMountOverrides?: MountOverrides;
  /** Scheduling priority for the execution. When not specified, defaults to lowest priority. */
  executionPriority?: number;
  /** A list of compute node execution details within this pipeline execution. */
  computeNodeExecutionDetails: ComputeNodeExecutionDetails[];
  /** The token to be used for the next set of paginated results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePipelineExecutionResponseSchema: Schema<DescribePipelineExecutionResponse> =
  s.object<DescribePipelineExecutionResponse>(
    {
      pipelineExecutionId: s.string(),
      pipelineName: s.string(),
      workspaceName: s.string(),
      pipelineVersion: s.string(),
      status: pipelineExecutionStatusSchema,
      startTime: s.optional(s.string()),
      endTime: s.optional(s.string()),
      requestEnvironmentVariables: executionEnvironmentVariablesSchema,
      requestMountOverrides: s.optional(s.lazy(() => mountOverridesSchema)),
      executionPriority: s.optional(s.int()),
      computeNodeExecutionDetails: s.array(s.lazy(() => computeNodeExecutionDetailsSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
