import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetsRequestUpdateAsset = {
  /**
   * An external ID to assign to the asset. The asset must not already have an external ID. The
   * external ID must be unique within your Amazon Web Services account. For more information, see
   * Using external IDs in the IoT SiteWise User Guide.
   */
  assetExternalId?: string;
  /** A friendly name for the asset. */
  assetName: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** A description for the asset. */
  assetDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetsRequestUpdateAssetSchema: Schema<AssetsRequestUpdateAsset> =
  s.object<AssetsRequestUpdateAsset>(
    {
      assetExternalId: s.optional(s.string()),
      assetName: s.string(),
      clientToken: s.optional(s.string()),
      assetDescription: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
