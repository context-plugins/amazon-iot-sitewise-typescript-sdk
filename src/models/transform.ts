import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionVariableSchema, type ExpressionVariable } from "./expression-variable.js";
import {
  transformProcessingConfigSchema,
  type TransformProcessingConfig,
} from "./transform-processing-config.js";

export type Transform = {
  /**
   * The mathematical expression that defines the transformation function. You can specify up to 10
   * variables per expression. You can specify up to 10 functions per expression. For more
   * information, see Quotas in the IoT SiteWise User Guide.
   */
  expression: string;
  /** The list of variables used in the expression. */
  variables: ExpressionVariable[];
  processingConfig?: TransformProcessingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformSchema: Schema<Transform> = s.object<Transform>(
  {
    expression: s.string(),
    variables: s.array(s.lazy(() => expressionVariableSchema)),
    processingConfig: s.optional(s.lazy(() => transformProcessingConfigSchema)),
  },
  { additionalProperties: s.json() },
);
