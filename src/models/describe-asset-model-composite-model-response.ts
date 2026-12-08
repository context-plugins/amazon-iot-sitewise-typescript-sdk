import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionDefinitionSchema, type ActionDefinition } from "./action-definition.js";
import {
  assetModelCompositeModelPathSegmentSchema,
  type AssetModelCompositeModelPathSegment,
} from "./asset-model-composite-model-path-segment.js";
import {
  assetModelCompositeModelSummarySchema,
  type AssetModelCompositeModelSummary,
} from "./asset-model-composite-model-summary.js";
import { assetModelPropertySchema, type AssetModelProperty } from "./asset-model-property.js";
import { compositionDetailsSchema, type CompositionDetails } from "./composition-details.js";

export type DescribeAssetModelCompositeModelResponse = {
  /** The ID of the asset model, in UUID format. */
  assetModelId: string;
  /** The ID of a composite model on this asset model. */
  assetModelCompositeModelId: string;
  /** The external ID of a composite model on this asset model. */
  assetModelCompositeModelExternalId?: string;
  /** The path to the composite model listing the parent composite models. */
  assetModelCompositeModelPath: AssetModelCompositeModelPathSegment[];
  /** The unique, friendly name for the composite model. */
  assetModelCompositeModelName: string;
  /** The description for the composite model. */
  assetModelCompositeModelDescription: string;
  /** The composite model type. Valid values are AWS/ALARM, CUSTOM, or AWS/L4E_ANOMALY. */
  assetModelCompositeModelType: string;
  /** The property definitions of the composite model. */
  assetModelCompositeModelProperties: AssetModelProperty[];
  compositionDetails?: CompositionDetails;
  /** The list of composite model summaries for the composite model. */
  assetModelCompositeModelSummaries: AssetModelCompositeModelSummary[];
  /** The available actions for a composite model on this asset model. */
  actionDefinitions?: ActionDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssetModelCompositeModelResponseSchema: Schema<DescribeAssetModelCompositeModelResponse> =
  s.object<DescribeAssetModelCompositeModelResponse>(
    {
      assetModelId: s.string(),
      assetModelCompositeModelId: s.string(),
      assetModelCompositeModelExternalId: s.optional(s.string()),
      assetModelCompositeModelPath: s.array(s.lazy(() => assetModelCompositeModelPathSegmentSchema)),
      assetModelCompositeModelName: s.string(),
      assetModelCompositeModelDescription: s.string(),
      assetModelCompositeModelType: s.string(),
      assetModelCompositeModelProperties: s.array(s.lazy(() => assetModelPropertySchema)),
      compositionDetails: s.optional(s.lazy(() => compositionDetailsSchema)),
      assetModelCompositeModelSummaries: s.array(s.lazy(() => assetModelCompositeModelSummarySchema)),
      actionDefinitions: s.optional(s.array(s.lazy(() => actionDefinitionSchema))),
    },
    { additionalProperties: s.json() },
  );
