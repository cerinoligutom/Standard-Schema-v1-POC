import { validate, isSuccess, isFailure, formatIssues } from '@standard-schema-poc/core';
import type { StandardSchemaV1, StandardSchemaV1Issue } from '@standard-schema-poc/core';

/**
 * Custom error class for validation errors
 */
export class ValidationError extends Error {
  constructor(
    public issues: ReadonlyArray<StandardSchemaV1Issue>,
    message?: string
  ) {
    super(message || formatIssues(issues));
    this.name = 'ValidationError';
  }
}

/**
 * Validates data and throws an error if validation fails
 */
export function validateOrThrow<T>(
  schema: StandardSchemaV1<unknown, T>,
  value: unknown
): T {
  const result = validate(schema, value);

  if (isSuccess(result)) {
    return result.value;
  }

  if (isFailure(result)) {
    throw new ValidationError(result.issues);
  }

  throw new Error('Unknown validation result');
}

/**
 * Demonstrates error handling with Standard Schema
 */
export function demonstrateErrorHandling(
  libraryName: string,
  schema: StandardSchemaV1
): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Error Handling - ${libraryName}`);
  console.log('='.repeat(60));

  const invalidData = {
    id: 'invalid',
    email: 'not-an-email',
  };

  console.log('\n1️⃣ Using type guards:');
  const result = validate(schema, invalidData);
  if (isSuccess(result)) {
    console.log('✅ Validation succeeded:', result.value);
  } else if (isFailure(result)) {
    console.log('❌ Validation failed:');
    result.issues.forEach((issue, index) => {
      const path = issue.path ? issue.path.join('.') : 'root';
      console.log(`   ${index + 1}. [${path}] ${issue.message}`);
    });
  }

  console.log('\n2️⃣ Using validateOrThrow:');
  try {
    validateOrThrow(schema, invalidData);
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log('❌ Caught ValidationError:');
      console.log(error.message);
      console.log('\nIssue details:', error.issues);
    }
  }

  console.log('\n3️⃣ Using formatIssues helper:');
  const formattedResult = validate(schema, invalidData);
  if (isFailure(formattedResult)) {
    const formatted = formatIssues(formattedResult.issues);
    console.log('❌ Formatted errors:\n' + formatted);
  }
}
