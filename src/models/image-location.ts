import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageLocation = {
  /** The ID of the image. */
  id: string;
  /**
   * The URL where the image is available. The URL is valid for 15 minutes so that you can view and
   * download the image
   */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageLocationSchema: Schema<ImageLocation> = s.object<ImageLocation>(
  {
    id: s.string(),
    url: s.string(),
  },
  { additionalProperties: s.json() },
);
