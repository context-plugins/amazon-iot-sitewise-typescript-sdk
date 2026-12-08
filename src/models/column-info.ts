import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { columnTypeSchema, type ColumnType } from "./column-type.js";

export type ColumnInfo = {
  /** The name of the column description. */
  name?: string;
  type?: ColumnType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnInfoSchema: Schema<ColumnInfo> = s.object<ColumnInfo>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => columnTypeSchema)),
  },
  { additionalProperties: s.json() },
);
