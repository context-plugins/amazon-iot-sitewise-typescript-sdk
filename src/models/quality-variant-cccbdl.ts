import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const QualityVariantCccbdl = {
  Good: "GOOD",
  Bad: "BAD",
  Uncertain: "UNCERTAIN",
} as const;
export type QualityVariantCccbdl =
  | (typeof QualityVariantCccbdl)[keyof typeof QualityVariantCccbdl]
  | (string & {});

export const qualityVariantCccbdlSchema: EnumSchema<QualityVariantCccbdl> =
  s.enumOf<QualityVariantCccbdl>(QualityVariantCccbdl);
