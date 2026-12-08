import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionVariableSchema, type ExpressionVariable } from "./expression-variable.js";
import { metricProcessingConfigSchema, type MetricProcessingConfig } from "./metric-processing-config.js";
import { metricWindowSchema, type MetricWindow } from "./metric-window.js";

export type Metric = {
  /**
   * The mathematical expression that defines the metric aggregation function. You can specify up to
   * 10 variables per expression. You can specify up to 10 functions per expression. For more
   * information, see Quotas in the IoT SiteWise User Guide.
   */
  expression?: string;
  /** The list of variables used in the expression. */
  variables?: ExpressionVariable[];
  window: MetricWindow;
  processingConfig?: MetricProcessingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metricSchema: Schema<Metric> = s.object<Metric>(
  {
    expression: s.optional(s.string()),
    variables: s.optional(s.array(s.lazy(() => expressionVariableSchema))),
    window: metricWindowSchema,
    processingConfig: s.optional(s.lazy(() => metricProcessingConfigSchema)),
  },
  { additionalProperties: s.json() },
);
