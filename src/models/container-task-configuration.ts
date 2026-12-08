import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ephemeralStorageConfigurationSchema,
  type EphemeralStorageConfiguration,
} from "./ephemeral-storage-configuration.js";
import { mountSchema, type Mount } from "./mount.js";
import { processingTypeSchema, type ProcessingType } from "./processing-type.js";
import { processingUnitSchema, type ProcessingUnit } from "./processing-unit.js";

export type ContainerTaskConfiguration = {
  /** The Amazon ECR image URI for the task container. */
  ecrUri: string;
  /**
   * The ARN of the IAM role that grants the containerized workload permissions to access AWS
   * resources.
   */
  taskExecutionRole: string;
  /** The processing type for compute resources. */
  processingType: ProcessingType;
  /** The processing unit allocation that determines the vCPU, memory, and GPU resources. */
  processingUnit: ProcessingUnit;
  ephemeralStorageConfiguration?: EphemeralStorageConfiguration;
  /** The command to execute in the container. */
  command?: string[];
  /** The timeout in seconds for task execution. Default: 3600 (1 hour). */
  timeoutSeconds?: number;
  /** Environment variables passed to the container at runtime. */
  environmentVariables?: Record<string, string>;
  /**
   * Mounts attached to the container filesystem. Each mount exposes an external data source as a
   * local directory inside the container. The service assigns each mount a container path based on
   * the mount name. The container reads files through that path as if the data were on the local
   * filesystem.
   */
  mounts?: Mount[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const containerTaskConfigurationSchema: Schema<ContainerTaskConfiguration> =
  s.object<ContainerTaskConfiguration>(
    {
      ecrUri: s.string(),
      taskExecutionRole: s.string(),
      processingType: processingTypeSchema,
      processingUnit: processingUnitSchema,
      ephemeralStorageConfiguration: s.optional(s.lazy(() => ephemeralStorageConfigurationSchema)),
      command: s.optional(s.array(s.string())),
      timeoutSeconds: s.optional(s.int()),
      environmentVariables: s.optional(s.record(s.string(), s.string())),
      mounts: s.optional(s.array(s.lazy(() => mountSchema))),
    },
    { additionalProperties: s.json() },
  );
