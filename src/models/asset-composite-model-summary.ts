import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetCompositeModelPathSegmentSchema,
  type AssetCompositeModelPathSegment,
} from "./asset-composite-model-path-segment.js";

export type AssetCompositeModelSummary = {
  /** The ID of the composite model that this summary describes. */
  id: string;
  /**
   * An external ID to assign to the asset model. If the composite model is a derived composite
   * model, or one nested inside a component model, you can only set the external ID using
   * UpdateAssetModelCompositeModel and specifying the derived ID of the model or property from the
   * created model it's a part of.
   */
  externalId?: string;
  /** The name of the composite model that this summary describes. */
  name: string;
  /**
   * The type of asset model. ASSET_MODEL – (default) An asset model that you can use to create
   * assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable
   * component that you can include in the composite models of other asset models. You can't create
   * assets directly from this type of asset model.
   */
  type: string;
  /** A description of the composite model that this summary describes. */
  description: string;
  /** The path that includes all the components of the asset model for the asset. */
  path: AssetCompositeModelPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetCompositeModelSummarySchema: Schema<AssetCompositeModelSummary> =
  s.object<AssetCompositeModelSummary>(
    {
      id: s.string(),
      externalId: s.optional(s.string()),
      name: s.string(),
      type: s.string(),
      description: s.string(),
      path: s.array(s.lazy(() => assetCompositeModelPathSegmentSchema)),
    },
    { additionalProperties: s.json() },
  );
