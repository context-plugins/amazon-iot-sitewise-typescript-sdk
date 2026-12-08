import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FormatSettings = {
  /** The target frame rate for the output. */
  framesPerSecond?: number;
  /** The target width of the output, in pixels. */
  widthInPixels?: number;
  /** The target height of the output, in pixels. */
  heightInPixels?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const formatSettingsSchema: Schema<FormatSettings> = s.object<FormatSettings>(
  {
    framesPerSecond: s.optional(s.int()),
    widthInPixels: s.optional(s.int()),
    heightInPixels: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
