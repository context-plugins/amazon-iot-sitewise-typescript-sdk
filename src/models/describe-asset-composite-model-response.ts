import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionDefinitionSchema, type ActionDefinition } from "./action-definition.js";
import {
  assetCompositeModelPathSegmentSchema,
  type AssetCompositeModelPathSegment,
} from "./asset-composite-model-path-segment.js";
import {
  assetCompositeModelSummarySchema,
  type AssetCompositeModelSummary,
} from "./asset-composite-model-summary.js";
import {
  assetPropertyAwsIoTSiteWiseCompositeModelsApiSchema,
  type AssetPropertyAwsIoTSiteWiseCompositeModelsApi,
} from "./asset-property-aws-io-tsite-wise-composite-models-api.js";

export type DescribeAssetCompositeModelResponse = {
  /**
   * The ID of the asset, in UUID format. This ID uniquely identifies the asset within IoT SiteWise
   * and can be used with other IoT SiteWise APIs.
   */
  assetId: string;
  /** The ID of a composite model on this asset. */
  assetCompositeModelId: string;
  /**
   * An external ID to assign to the asset model. If the composite model is a component-based
   * composite model, or one nested inside a component model, you can only set the external ID using
   * UpdateAssetModelCompositeModel and specifying the derived ID of the model or property from the
   * created model it's a part of.
   */
  assetCompositeModelExternalId?: string;
  /** The path to the composite model listing the parent composite models. */
  assetCompositeModelPath: AssetCompositeModelPathSegment[];
  /** The unique, friendly name for the composite model. */
  assetCompositeModelName: string;
  /** A description for the composite model. */
  assetCompositeModelDescription: string;
  /** The composite model type. Valid values are AWS/ALARM, CUSTOM, or AWS/L4E_ANOMALY. */
  assetCompositeModelType: string;
  /** The property definitions of the composite model that was used to create the asset. */
  assetCompositeModelProperties: AssetPropertyAwsIoTSiteWiseCompositeModelsApi[];
  /** The list of composite model summaries. */
  assetCompositeModelSummaries: AssetCompositeModelSummary[];
  /** The available actions for a composite model on this asset. */
  actionDefinitions?: ActionDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssetCompositeModelResponseSchema: Schema<DescribeAssetCompositeModelResponse> =
  s.object<DescribeAssetCompositeModelResponse>(
    {
      assetId: s.string(),
      assetCompositeModelId: s.string(),
      assetCompositeModelExternalId: s.optional(s.string()),
      assetCompositeModelPath: s.array(s.lazy(() => assetCompositeModelPathSegmentSchema)),
      assetCompositeModelName: s.string(),
      assetCompositeModelDescription: s.string(),
      assetCompositeModelType: s.string(),
      assetCompositeModelProperties: s.array(
        s.lazy(() => assetPropertyAwsIoTSiteWiseCompositeModelsApiSchema),
      ),
      assetCompositeModelSummaries: s.array(s.lazy(() => assetCompositeModelSummarySchema)),
      actionDefinitions: s.optional(s.array(s.lazy(() => actionDefinitionSchema))),
    },
    { additionalProperties: s.json() },
  );
