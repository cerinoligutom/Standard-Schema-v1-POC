import type { Schema } from 'yup';
import type {
  ValidationAdapter,
  StandardSchemaV1Result,
  StandardSchemaV1Issue,
} from '@standard-schema-poc/core';

/**
 * Yup adapter for Standard Schema
 */
export const yupAdapter: ValidationAdapter<Schema> = {
  validate: (schema, value) => {
    try {
      const validatedValue = schema.validateSync(value, { abortEarly: false });
      return {
        success: true,
        value: validatedValue,
      } as StandardSchemaV1Result<unknown>;
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'inner' in error) {
        const validationError = error as { inner: Array<{ path?: string; message: string }> };
        const issues: StandardSchemaV1Issue[] = validationError.inner.map((err) => ({
          message: err.message,
          path: err.path ? err.path.split('.') : undefined,
        }));

        return {
          success: false,
          issues,
        };
      }

      return {
        success: false,
        issues: [{ message: 'Unknown validation error' }],
      };
    }
  },
};
