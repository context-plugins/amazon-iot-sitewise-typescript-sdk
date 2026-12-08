import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KendraSourceDetail = {
  /** The knowledgeBaseArn details for the Kendra dataset source. */
  knowledgeBaseArn: string;
  /** The roleARN details for the Kendra dataset source. */
  roleArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kendraSourceDetailSchema: Schema<KendraSourceDetail> = s.object<KendraSourceDetail>(
  {
    knowledgeBaseArn: s.string(),
    roleArn: s.string(),
  },
  { additionalProperties: s.json() },
);
