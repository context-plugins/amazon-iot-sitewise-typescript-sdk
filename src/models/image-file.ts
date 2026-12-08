import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageFile = {
  /**
   * The image file contents, represented as a base64-encoded string. The file size must be less
   * than 1 MB.
   */
  data: string;
  /** The file type of the image. @default "PNG" */
  type?: "PNG";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageFileSchema: Schema<ImageFile> = s.object<ImageFile>(
  {
    data: s.string(),
    type: s.defaulted(s.literal("PNG"), "PNG"),
  },
  { additionalProperties: s.json() },
);
