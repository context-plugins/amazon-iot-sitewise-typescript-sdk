import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeLocationSchema, type ComputeLocation } from "./compute-location.js";
import { forwardingConfigSchema, type ForwardingConfig } from "./forwarding-config.js";

export type TransformProcessingConfig = {
  /** The compute location for the given transform property. */
  computeLocation: ComputeLocation;
  forwardingConfig?: ForwardingConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transformProcessingConfigSchema: Schema<TransformProcessingConfig> =
  s.object<TransformProcessingConfig>(
    {
      computeLocation: computeLocationSchema,
      forwardingConfig: s.optional(s.lazy(() => forwardingConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
