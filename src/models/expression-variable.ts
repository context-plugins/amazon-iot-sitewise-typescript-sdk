import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { variableValueSchema, type VariableValue } from "./variable-value.js";

export type ExpressionVariable = {
  /** The friendly name of the variable to be used in the expression. */
  name: string;
  value: VariableValue;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionVariableSchema: Schema<ExpressionVariable> = s.object<ExpressionVariable>(
  {
    name: s.string(),
    value: variableValueSchema,
  },
  { additionalProperties: s.json() },
);
