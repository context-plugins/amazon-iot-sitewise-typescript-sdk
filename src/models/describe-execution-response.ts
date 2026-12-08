import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { resolveToSchema, type ResolveTo } from "./resolve-to.js";
import { targetResourceSchema, type TargetResource } from "./target-resource.js";

export type DescribeExecutionResponse = {
  /** The ID of the execution. */
  executionId: string;
  /** The type of action exectued. */
  actionType?: string;
  targetResource: TargetResource;
  /** The version of the target resource. */
  targetResourceVersion: string;
  resolveTo?: ResolveTo;
  /** The time the process started. */
  executionStartTime: Date;
  /** The time the process ended. */
  executionEndTime?: Date;
  executionStatus: ExecutionStatus;
  /** The result of the execution. */
  executionResult?: Record<string, string>;
  /**
   * Provides detailed information about the execution of your anomaly detection models. This
   * includes model metrics and training timestamps for both training and inference actions. The
   * training action (Amazon Web Services/ANOMALY_DETECTION_TRAINING), includes performance metrics
   * that help you compare different versions of your anomaly detection models. These metrics
   * provide insights into the model's performance during the training process. The inference action
   * (Amazon Web Services/ANOMALY_DETECTION_INFERENCE), includes information about the results of
   * executing your anomaly detection models. This
   */
  executionDetails?: Record<string, string>;
  /** Entity version used for the execution. */
  executionEntityVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeExecutionResponseSchema: Schema<DescribeExecutionResponse> =
  s.object<DescribeExecutionResponse>(
    {
      executionId: s.string(),
      actionType: s.optional(s.string()),
      targetResource: targetResourceSchema,
      targetResourceVersion: s.string(),
      resolveTo: s.optional(s.lazy(() => resolveToSchema)),
      executionStartTime: s.dateTime(),
      executionEndTime: s.optional(s.dateTime()),
      executionStatus: executionStatusSchema,
      executionResult: s.optional(s.record(s.string(), s.string())),
      executionDetails: s.optional(s.record(s.string(), s.string())),
      executionEntityVersion: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
