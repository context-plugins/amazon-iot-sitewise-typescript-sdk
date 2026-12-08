import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computationModelStatusSchema, type ComputationModelStatus } from "./computation-model-status.js";

export type CreateComputationModelResponse = {
  /** The ID of the computation model. */
  computationModelId: string;
  /**
   * The ARN of the computation model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:computation-model/${ComputationModelId}
   */
  computationModelArn: string;
  computationModelStatus: ComputationModelStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createComputationModelResponseSchema: Schema<CreateComputationModelResponse> =
  s.object<CreateComputationModelResponse>(
    {
      computationModelId: s.string(),
      computationModelArn: s.string(),
      computationModelStatus: computationModelStatusSchema,
    },
    { additionalProperties: s.json() },
  );
