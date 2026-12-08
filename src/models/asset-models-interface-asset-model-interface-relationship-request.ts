import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  propertyMappingConfigurationSchema,
  type PropertyMappingConfiguration,
} from "./property-mapping-configuration.js";

export type AssetModelsInterfaceAssetModelInterfaceRelationshipRequest = {
  propertyMappingConfiguration: PropertyMappingConfiguration;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetModelsInterfaceAssetModelInterfaceRelationshipRequestSchema: Schema<AssetModelsInterfaceAssetModelInterfaceRelationshipRequest> =
  s.object<AssetModelsInterfaceAssetModelInterfaceRelationshipRequest>(
    {
      propertyMappingConfiguration: propertyMappingConfigurationSchema,
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
