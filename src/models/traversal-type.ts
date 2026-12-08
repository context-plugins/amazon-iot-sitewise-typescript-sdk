import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TraversalType = {
  PathToRoot: "PATH_TO_ROOT",
} as const;
export type TraversalType = (typeof TraversalType)[keyof typeof TraversalType] | (string & {});

export const traversalTypeSchema: EnumSchema<TraversalType> = s.enumOf<TraversalType>(TraversalType);
