import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  computationModelConfigurationSchema,
  type ComputationModelConfiguration,
} from "./computation-model-configuration.js";
import {
  computationModelDataBindingValueSchema,
  type ComputationModelDataBindingValue,
} from "./computation-model-data-binding-value.js";

export type ComputationModelsRequest = {
  /** The name of the computation model. */
  computationModelName: string;
  /** The description of the computation model. */
  computationModelDescription?: string;
  computationModelConfiguration: ComputationModelConfiguration;
  /**
   * The data binding for the computation model. Key is a variable name defined in configuration.
   * Value is a ComputationModelDataBindingValue referenced by the variable.
   */
  computationModelDataBinding: Record<string, ComputationModelDataBindingValue>;
  /**
   * A unique case-sensitive identifier that you can provide to ensure the idempotency of the
   * request. Don't reuse this client token if a new idempotent request is required.
   */
  clientToken?: string;
  /**
   * A list of key-value pairs that contain metadata for the asset. For more information, see
   * Tagging your IoT SiteWise resources in the IoT SiteWise User Guide.
   */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelsRequestSchema: Schema<ComputationModelsRequest> =
  s.object<ComputationModelsRequest>(
    {
      computationModelName: s.string(),
      computationModelDescription: s.optional(s.string()),
      computationModelConfiguration: computationModelConfigurationSchema,
      computationModelDataBinding: s.record(
        s.string(),
        s.lazy(() => computationModelDataBindingValueSchema),
      ),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
