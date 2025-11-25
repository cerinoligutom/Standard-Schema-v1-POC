import { z } from 'zod';
import type {
  ValidationAdapter,
  StandardSchemaV1Result,
  StandardSchemaV1Issue,
} from '@standard-schema-poc/core';

/**
 * Zod v4 adapter for Standard Schema
 */
export const zodAdapter: ValidationAdapter<z.ZodType> = {
  validate: (schema: z.ZodType, value: unknown) => {
    const result = schema.safeParse(value);

    if (result.success) {
      return {
        success: true,
        value: result.data,
      } as StandardSchemaV1Result<unknown>;
    }

    const issues: StandardSchemaV1Issue[] = result.error.issues.map((error: z.ZodIssue) => ({
      message: error.message,
      path: error.path.map((p) => String(p)),
    }));

    return {
      success: false,
      issues,
    };
  },
};
