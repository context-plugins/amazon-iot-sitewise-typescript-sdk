import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { compositeModelPropertySchema, type CompositeModelProperty } from "./composite-model-property.js";
import { propertySchema, type Property } from "./property.js";

export type DescribeAssetPropertyResponse = {
  /** The ID of the asset, in UUID format. */
  assetId: string;
  /**
   * The external ID of the asset. For more information, see Using external IDs in the IoT SiteWise
   * User Guide.
   */
  assetExternalId?: string;
  /** The name of the asset. */
  assetName: string;
  /** The ID of the asset model, in UUID format. */
  assetModelId: string;
  assetProperty?: Property;
  compositeModel?: CompositeModelProperty;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAssetPropertyResponseSchema: Schema<DescribeAssetPropertyResponse> =
  s.object<DescribeAssetPropertyResponse>(
    {
      assetId: s.string(),
      assetExternalId: s.optional(s.string()),
      assetName: s.string(),
      assetModelId: s.string(),
      assetProperty: s.optional(s.lazy(() => propertySchema)),
      compositeModel: s.optional(s.lazy(() => compositeModelPropertySchema)),
    },
    { additionalProperties: s.json() },
  );
