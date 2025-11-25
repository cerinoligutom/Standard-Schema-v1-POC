/**
 * Standard Schema Types
 * Based on: https://standardschema.dev/
 */

export interface StandardSchemaV1<Input = unknown, Output = Input> {
  readonly '~standard': {
    readonly version: 1;
    readonly vendor: string;
    readonly validate: (
      value: unknown
    ) => StandardSchemaV1Result<Output>;
  };
}

export type StandardSchemaV1Result<Output> =
  | StandardSchemaV1SuccessResult<Output>
  | StandardSchemaV1FailureResult;

export interface StandardSchemaV1SuccessResult<Output> {
  readonly success: true;
  readonly value: Output;
}

export interface StandardSchemaV1FailureResult {
  readonly success: false;
  readonly issues: ReadonlyArray<StandardSchemaV1Issue>;
}

export interface StandardSchemaV1Issue {
  readonly message: string;
  readonly path?: ReadonlyArray<string | number>;
}

/**
 * Utility type to infer the output type from a Standard Schema
 */
export type InferOutput<T> = T extends StandardSchemaV1<unknown, infer Output>
  ? Output
  : never;

/**
 * Utility type to infer the input type from a Standard Schema
 */
export type InferInput<T> = T extends StandardSchemaV1<infer Input, unknown>
  ? Input
  : never;
