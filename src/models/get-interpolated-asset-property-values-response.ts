import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  interpolatedAssetPropertyValueSchema,
  type InterpolatedAssetPropertyValue,
} from "./interpolated-asset-property-value.js";

export type GetInterpolatedAssetPropertyValuesResponse = {
  /** The requested interpolated values. */
  interpolatedAssetPropertyValues: InterpolatedAssetPropertyValue[];
  /** The token for the next set of results, or null if there are no additional results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getInterpolatedAssetPropertyValuesResponseSchema: Schema<GetInterpolatedAssetPropertyValuesResponse> =
  s.object<GetInterpolatedAssetPropertyValuesResponse>(
    {
      interpolatedAssetPropertyValues: s.array(s.lazy(() => interpolatedAssetPropertyValueSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
