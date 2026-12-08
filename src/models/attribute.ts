import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Attribute = {
  /**
   * The default value of the asset model property attribute. All assets that you create from the
   * asset model contain this attribute value. You can update an attribute's value after you create
   * an asset. For more information, see Updating attribute values in the IoT SiteWise User Guide.
   */
  defaultValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeSchema: Schema<Attribute> = s.object<Attribute>(
  {
    defaultValue: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
