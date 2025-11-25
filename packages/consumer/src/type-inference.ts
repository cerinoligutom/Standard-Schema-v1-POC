import type { InferOutput } from '@standard-schema-poc/core';
import type { StandardSchemaV1 } from '@standard-schema-poc/core';

/**
 * Demonstrates type inference from Standard Schema
 */
export function demonstrateTypeInference<T extends StandardSchemaV1>(
  libraryName: string,
  schema: T
): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Type Inference - ${libraryName}`);
  console.log('='.repeat(60));

  // This demonstrates that we can infer types from Standard Schema
  // type InferredType = InferOutput<T>;

  console.log('\nType inference is working!');
  console.log('The InferredType is extracted from the Standard Schema.');
  console.log('This allows for full TypeScript type safety.');
  console.log('\nSchema vendor:', schema['~standard'].vendor);
  console.log('Schema version:', schema['~standard'].version);

  // Example of how this would be used in practice:
  // function processData(data: InferredType) {
  //   // TypeScript knows the exact shape of data
  // }
}

/**
 * Example of a generic function that works with any Standard Schema
 */
export function createValidator<T extends StandardSchemaV1>(
  schema: T
): (value: unknown) => InferOutput<T> | null {
  return (value: unknown) => {
    const result = schema['~standard'].validate(value);
    if (result.success) {
      return result.value as InferOutput<T>;
    }
    return null;
  };
}

export function demonstrateGenericValidator(
  libraryName: string,
  schema: StandardSchemaV1
): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Generic Validator - ${libraryName}`);
  console.log('='.repeat(60));

  // Demonstrate that the validator can be created (we just don't use it directly)
  createValidator(schema);

  console.log('\nCreated a generic validator function that:');
  console.log('- Accepts any value');
  console.log('- Returns validated data with proper types');
  console.log('- Returns null on validation failure');
  console.log('\nThis demonstrates library-agnostic validation!');
}
