import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageFileSchema, type ImageFile } from "./image-file.js";

export type Image = {
  /** The ID of an existing image. Specify this parameter to keep an existing image. */
  id?: string;
  file?: ImageFile;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    id: s.optional(s.string()),
    file: s.optional(s.lazy(() => imageFileSchema)),
  },
  { additionalProperties: s.json() },
);
