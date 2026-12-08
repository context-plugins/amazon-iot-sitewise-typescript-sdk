import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  assetModelCompositeModelPathSegmentSchema,
  type AssetModelCompositeModelPathSegment,
} from "./asset-model-composite-model-path-segment.js";

export type AssetModelCompositeModelSummary = {
  /** The ID of the composite model that this summary describes.. */
  id: string;
  /**
   * The external ID of a composite model on this asset model. For more information, see Using
   * external IDs in the IoT SiteWise User Guide.
   */
  externalId?: string;
  /** The name of the composite model that this summary describes.. */
  name: string;
  /** The composite model type. Valid values are AWS/ALARM, CUSTOM, or AWS/L4E_ANOMALY. */
  type: string;
  /** The description of the composite model that this summary describes.. */
  description?: string;
  /** The path that includes all the pieces that make up the composite model. */
  path?: AssetModelCompositeModelPathSegment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelCompositeModelSummarySchema: Schema<AssetModelCompositeModelSummary> =
  s.object<AssetModelCompositeModelSummary>(
    {
      id: s.string(),
      externalId: s.optional(s.string()),
      name: s.string(),
      type: s.string(),
      description: s.optional(s.string()),
      path: s.optional(s.array(s.lazy(() => assetModelCompositeModelPathSegmentSchema))),
    },
    { additionalProperties: s.json() },
  );
