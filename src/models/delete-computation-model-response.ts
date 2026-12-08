import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computationModelStatusSchema, type ComputationModelStatus } from "./computation-model-status.js";

export type DeleteComputationModelResponse = {
  computationModelStatus: ComputationModelStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteComputationModelResponseSchema: Schema<DeleteComputationModelResponse> =
  s.object<DeleteComputationModelResponse>(
    {
      computationModelStatus: computationModelStatusSchema,
    },
    { additionalProperties: s.json() },
  );
