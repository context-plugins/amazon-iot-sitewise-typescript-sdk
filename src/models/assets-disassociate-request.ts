import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AssetsDisassociateRequest = {
  /**
   * The ID of a hierarchy in the parent asset's model. (This can be either the actual ID in UUID
   * format, or else externalId: followed by the external ID, if it has one. For more information,
   * see Referencing objects with external IDs in the IoT SiteWise User Guide.) Hierarchies allow
   * different groupings of assets to be formed that all come from the same asset model. You can use
   * the hierarchy ID to identify the correct asset to disassociate. For more information, see Asset
   * hierarchies in the IoT SiteWise User Guide.
   */
  hierarchyId: string;
  /**
   * The ID of the child asset to disassociate. This can be either the actual ID in UUID format, or
   * else externalId: followed by the external ID, if it has one. For more information, see
   * Referencing objects with external IDs in the IoT SiteWise User Guide.
   */
  childAssetId: string;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetsDisassociateRequestSchema: Schema<AssetsDisassociateRequest> =
  s.object<AssetsDisassociateRequest>(
    {
      hierarchyId: s.string(),
      childAssetId: s.string(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
