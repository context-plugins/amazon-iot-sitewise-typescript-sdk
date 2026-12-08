import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ColumnInformation = {
  /** The name of the column. */
  name: string;
  /**
   * The data type of the column. Valid values are STRING, DOUBLE, BOOLEAN, INTEGER, TIMESTAMP, and
   * VARIANT.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const columnInformationSchema: Schema<ColumnInformation> = s.object<ColumnInformation>(
  {
    name: s.string(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
