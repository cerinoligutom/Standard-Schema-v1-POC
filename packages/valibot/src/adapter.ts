import * as v from 'valibot';
import type {
  ValidationAdapter,
  StandardSchemaV1Result,
  StandardSchemaV1Issue,
} from '@standard-schema-poc/core';

/**
 * Valibot adapter for Standard Schema
 */
export const valibotAdapter: ValidationAdapter<v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>> = {
  validate: (schema, value) => {
    const result = v.safeParse(schema, value);

    if (result.success) {
      return {
        success: true,
        value: result.output,
      } as StandardSchemaV1Result<unknown>;
    }

    const issues: StandardSchemaV1Issue[] = result.issues.map((issue) => ({
      message: issue.message,
      path: issue.path?.map((item) => item.key).filter((key): key is string | number => key !== undefined),
    }));

    return {
      success: false,
      issues,
    };
  },
};
