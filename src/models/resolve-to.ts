import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResolveTo = {
  /** The ID of the asset that the resource resolves to. */
  assetId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resolveToSchema: Schema<ResolveTo> = s.object<ResolveTo>(
  {
    assetId: s.string(),
  },
  { additionalProperties: s.json() },
);
