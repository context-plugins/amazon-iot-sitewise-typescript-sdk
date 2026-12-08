import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionConfigSchema, type SessionConfig } from "./session-config.js";

export type DatasetConfig = {
  session?: SessionConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const datasetConfigSchema: Schema<DatasetConfig> = s.object<DatasetConfig>(
  {
    session: s.optional(s.lazy(() => sessionConfigSchema)),
  },
  { additionalProperties: s.json() },
);
