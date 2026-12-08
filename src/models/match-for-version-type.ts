import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const MatchForVersionType = {
  Latest: "LATEST",
  Active: "ACTIVE",
} as const;
export type MatchForVersionType =
  | (typeof MatchForVersionType)[keyof typeof MatchForVersionType]
  | (string & {});

export const matchForVersionTypeSchema: EnumSchema<MatchForVersionType> =
  s.enumOf<MatchForVersionType>(MatchForVersionType);
