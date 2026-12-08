import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TargetResource = {
  /** The ID of the asset, in UUID format. */
  assetId?: string;
  /** The ID of the computation model. */
  computationModelId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetResourceSchema: Schema<TargetResource> = s.object<TargetResource>(
  {
    assetId: s.optional(s.string()),
    computationModelId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
