import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locationSchema, type Location } from "./location.js";

export type Source = {
  /** Contains the ARN of the dataset. If the source is Kendra, it's the ARN of the Kendra index. */
  arn?: string;
  location?: Location;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceSchema: Schema<Source> = s.object<Source>(
  {
    arn: s.optional(s.string()),
    location: s.optional(s.lazy(() => locationSchema)),
  },
  { additionalProperties: s.json() },
);
