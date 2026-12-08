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

export type ComputationModelsRequestUpdateComputationModel = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computationModelsRequestUpdateComputationModelSchema: Schema<ComputationModelsRequestUpdateComputationModel> =
  s.object<ComputationModelsRequestUpdateComputationModel>(
    {
      computationModelName: s.string(),
      computationModelDescription: s.optional(s.string()),
      computationModelConfiguration: computationModelConfigurationSchema,
      computationModelDataBinding: s.record(
        s.string(),
        s.lazy(() => computationModelDataBindingValueSchema),
      ),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
