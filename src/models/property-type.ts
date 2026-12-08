import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { measurementSchema, type Measurement } from "./measurement.js";
import { metricSchema, type Metric } from "./metric.js";
import { transformSchema, type Transform } from "./transform.js";

export type PropertyType = {
  attribute?: Attribute;
  measurement?: Measurement;
  transform?: Transform;
  metric?: Metric;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyTypeSchema: Schema<PropertyType> = s.object<PropertyType>(
  {
    attribute: s.optional(s.lazy(() => attributeSchema)),
    measurement: s.optional(s.lazy(() => measurementSchema)),
    transform: s.optional(s.lazy(() => transformSchema)),
    metric: s.optional(s.lazy(() => metricSchema)),
  },
  { additionalProperties: s.json() },
);
