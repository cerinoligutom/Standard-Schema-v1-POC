import type Joi from 'joi';
import type {
  ValidationAdapter,
  StandardSchemaV1Result,
  StandardSchemaV1Issue,
} from '@standard-schema-poc/core';

/**
 * Joi adapter for Standard Schema
 */
export const joiAdapter: ValidationAdapter<Joi.Schema> = {
  validate: (schema: Joi.Schema, value: unknown) => {
    const result = schema.validate(value, { abortEarly: false });

    if (!result.error) {
      return {
        success: true,
        value: result.value,
      } as StandardSchemaV1Result<unknown>;
    }

    const issues: StandardSchemaV1Issue[] = result.error.details.map((detail: Joi.ValidationErrorItem) => ({
      message: detail.message,
      path: detail.path.map((p: string | number) => String(p)),
    }));

    return {
      success: false,
      issues,
    };
  },
};
