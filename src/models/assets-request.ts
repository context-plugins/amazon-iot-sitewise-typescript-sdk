import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetsRequest = {
  /** A friendly name for the asset. */
  assetName: string;
  /**
   * The ID of the asset model from which to create the asset. This can be either the actual ID in
   * UUID format, or else externalId: followed by the external ID, if it has one. For more
   * information, see Referencing objects with external IDs in the IoT SiteWise User Guide.
   */
  assetModelId: string;
  /**
   * The ID to assign to the asset, if desired. IoT SiteWise automatically generates a unique ID for
   * you, so this parameter is never required. However, if you prefer to supply your own ID instead,
   * you can specify it here in UUID format. If you specify your own ID, it must be globally unique.
   */
  assetId?: string;
  /**
   * An external ID to assign to the asset. The external ID must be unique within your Amazon Web
   * Services account. For more information, see Using external IDs in the IoT SiteWise User Guide.
   */
  assetExternalId?: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the asset. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** A description for the asset. */
  assetDescription?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetsRequestSchema: Schema<AssetsRequest> = s.object<AssetsRequest>(
  {
    assetName: s.string(),
    assetModelId: s.string(),
    assetId: s.optional(s.string()),
    assetExternalId: s.optional(s.string()),
    clientToken: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    assetDescription: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
