import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kendraSourceDetailSchema, type KendraSourceDetail } from "./kendra-source-detail.js";

export type SourceDetail = {
  kendra?: KendraSourceDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceDetailSchema: Schema<SourceDetail> = s.object<SourceDetail>(
  {
    kendra: s.optional(s.lazy(() => kendraSourceDetailSchema)),
  },
  { additionalProperties: s.json() },
);
