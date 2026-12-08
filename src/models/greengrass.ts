import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Greengrass = {
  /**
   * The ARN of the Greengrass group. For more information about how to find a group's ARN, see
   * ListGroups and GetGroup in the IoT Greengrass V1 API Reference.
   */
  groupArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const greengrassSchema: Schema<Greengrass> = s.object<Greengrass>(
  {
    groupArn: s.string(),
  },
  { additionalProperties: s.json() },
);
