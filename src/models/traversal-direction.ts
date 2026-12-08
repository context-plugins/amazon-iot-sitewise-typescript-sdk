import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TraversalDirection = {
  Parent: "PARENT",
  Child: "CHILD",
} as const;
export type TraversalDirection = (typeof TraversalDirection)[keyof typeof TraversalDirection] | (string & {});

export const traversalDirectionSchema: EnumSchema<TraversalDirection> =
  s.enumOf<TraversalDirection>(TraversalDirection);
