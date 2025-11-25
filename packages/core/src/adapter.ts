import type {
  StandardSchemaV1,
  StandardSchemaV1Result,
  StandardSchemaV1Issue,
} from './types.js';

/**
 * Generic adapter interface for wrapping validation libraries
 */
export interface ValidationAdapter<TSchema, Input = unknown, Output = Input> {
  validate: (schema: TSchema, value: unknown) => StandardSchemaV1Result<Output>;
}

/**
 * Creates a Standard Schema wrapper from any validation library
 */
export function createStandardSchema<TSchema, Input = unknown, Output = Input>(
  vendor: string,
  schema: TSchema,
  adapter: ValidationAdapter<TSchema, Input, Output>
): StandardSchemaV1<Input, Output> {
  return {
    '~standard': {
      version: 1,
      vendor,
      validate: (value: unknown) => adapter.validate(schema, value),
    },
  };
}

/**
 * Validates a value against a Standard Schema
 */
export function validate<Output>(
  schema: StandardSchemaV1<unknown, Output>,
  value: unknown
): StandardSchemaV1Result<Output> {
  return schema['~standard'].validate(value);
}

/**
 * Type guard to check if validation was successful
 */
export function isSuccess<Output>(
  result: StandardSchemaV1Result<Output>
): result is { success: true; value: Output } {
  return result.success === true;
}

/**
 * Type guard to check if validation failed
 */
export function isFailure(
  result: StandardSchemaV1Result<unknown>
): result is { success: false; issues: ReadonlyArray<StandardSchemaV1Issue> } {
  return result.success === false;
}

/**
 * Formats validation issues into a readable error message
 */
export function formatIssues(
  issues: ReadonlyArray<StandardSchemaV1Issue>
): string {
  return issues
    .map((issue) => {
      const path = issue.path ? issue.path.join('.') : 'root';
      return `[${path}] ${issue.message}`;
    })
    .join('\n');
}
