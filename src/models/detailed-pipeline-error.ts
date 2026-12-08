import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeDetailedPipelineErrorSchema,
  type CodeDetailedPipelineError,
} from "./code-detailed-pipeline-error.js";

export type DetailedPipelineError = {
  /** The error code. */
  code: CodeDetailedPipelineError;
  /** The associated error message. */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailedPipelineErrorSchema: Schema<DetailedPipelineError> = s.object<DetailedPipelineError>(
  {
    code: codeDetailedPipelineErrorSchema,
    message: s.string(),
  },
  { additionalProperties: s.json() },
);
