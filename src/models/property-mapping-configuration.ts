import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { propertyMappingSchema, type PropertyMapping } from "./property-mapping.js";

export type PropertyMappingConfiguration = {
  /**
   * If true, properties are matched by name between the interface asset model and the asset model
   * where the interface is applied.
   */
  matchByPropertyName?: boolean;
  /**
   * If true, missing properties from the interface asset model are automatically created in the
   * asset model where the interface is applied.
   */
  createMissingProperty?: boolean;
  /**
   * A list of specific property mappings that override the automatic mapping by name when an
   * interface is applied to an asset model.
   */
  overrides?: PropertyMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyMappingConfigurationSchema: Schema<PropertyMappingConfiguration> =
  s.object<PropertyMappingConfiguration>(
    {
      matchByPropertyName: s.optional(s.boolean()),
      createMissingProperty: s.optional(s.boolean()),
      overrides: s.optional(s.array(s.lazy(() => propertyMappingSchema))),
    },
    { additionalProperties: s.json() },
  );
