import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionDefinitionSchema, type ActionDefinition } from "./action-definition.js";
import {
  computationModelConfigurationSchema,
  type ComputationModelConfiguration,
} from "./computation-model-configuration.js";
import {
  computationModelDataBindingValueSchema,
  type ComputationModelDataBindingValue,
} from "./computation-model-data-binding-value.js";
import { computationModelStatusSchema, type ComputationModelStatus } from "./computation-model-status.js";

export type DescribeComputationModelResponse = {
  /** The ID of the computation model. */
  computationModelId: string;
  /**
   * The ARN of the computation model, which has the following format.
   * arn:${Partition}:iotsitewise:${Region}:${Account}:computation-model/${ComputationModelId}
   */
  computationModelArn: string;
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
  /** The model creation date, in Unix epoch time. */
  computationModelCreationDate: Date;
  /** The date the model was last updated, in Unix epoch time. */
  computationModelLastUpdateDate: Date;
  computationModelStatus: ComputationModelStatus;
  /** The version of the computation model. */
  computationModelVersion: string;
  /** The available actions for this computation model. */
  actionDefinitions: ActionDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeComputationModelResponseSchema: Schema<DescribeComputationModelResponse> =
  s.object<DescribeComputationModelResponse>(
    {
      computationModelId: s.string(),
      computationModelArn: s.string(),
      computationModelName: s.string(),
      computationModelDescription: s.optional(s.string()),
      computationModelConfiguration: computationModelConfigurationSchema,
      computationModelDataBinding: s.record(
        s.string(),
        s.lazy(() => computationModelDataBindingValueSchema),
      ),
      computationModelCreationDate: s.dateTime(),
      computationModelLastUpdateDate: s.dateTime(),
      computationModelStatus: computationModelStatusSchema,
      computationModelVersion: s.string(),
      actionDefinitions: s.array(s.lazy(() => actionDefinitionSchema)),
    },
    { additionalProperties: s.json() },
  );
