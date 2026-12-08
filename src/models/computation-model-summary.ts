import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computationModelStatusSchema, type ComputationModelStatus } from "./computation-model-status.js";

export type ComputationModelSummary = {
  /** The ID of the computation model. */
  id: string;
  /**
   * The ARN of the computation model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:computation-model/${ComputationModelId}
   */
  arn: string;
  /** The name of the computation model. */
  name: string;
  /** The description of the computation model. */
  description?: string;
  /** The type of the computation model. @default "ANOMALY_DETECTION" */
  type?: "ANOMALY_DETECTION";
  /** The model creation date, in Unix epoch time. */
  creationDate: Date;
  /** The time the model was last updated, in Unix epoch time. */
  lastUpdateDate: Date;
  status: ComputationModelStatus;
  /** The version of the computation model. */
  version: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelSummarySchema: Schema<ComputationModelSummary> =
  s.object<ComputationModelSummary>(
    {
      id: s.string(),
      arn: s.string(),
      name: s.string(),
      description: s.optional(s.string()),
      type: s.defaulted(s.literal("ANOMALY_DETECTION"), "ANOMALY_DETECTION"),
      creationDate: s.dateTime(),
      lastUpdateDate: s.dateTime(),
      status: computationModelStatusSchema,
      version: s.string(),
    },
    { additionalProperties: s.json() },
  );
