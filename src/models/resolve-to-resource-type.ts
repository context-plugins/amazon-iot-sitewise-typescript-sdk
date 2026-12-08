import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ResolveToResourceType = {
  Asset: "ASSET",
} as const;
export type ResolveToResourceType =
  | (typeof ResolveToResourceType)[keyof typeof ResolveToResourceType]
  | (string & {});

export const resolveToResourceTypeSchema: EnumSchema<ResolveToResourceType> =
  s.enumOf<ResolveToResourceType>(ResolveToResourceType);
