import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CompositionRelationshipSummary = {
  /** The ID of the asset model, in UUID format. */
  assetModelId: string;
  /** The ID of a composite model on this asset model. */
  assetModelCompositeModelId: string;
  /** The composite model type. Valid values are AWS/ALARM, CUSTOM, or AWS/L4E_ANOMALY. */
  assetModelCompositeModelType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const compositionRelationshipSummarySchema: Schema<CompositionRelationshipSummary> =
  s.object<CompositionRelationshipSummary>(
    {
      assetModelId: s.string(),
      assetModelCompositeModelId: s.string(),
      assetModelCompositeModelType: s.string(),
    },
    { additionalProperties: s.json() },
  );
