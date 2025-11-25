import { validate, isSuccess, isFailure, formatIssues } from '@standard-schema-poc/core';
import type { StandardSchemaV1 } from '@standard-schema-poc/core';
import { validUserProfile } from './test-data.js';

/**
 * A generic function that works with ANY validation library
 * as long as it's wrapped in Standard Schema
 */
export function validateUserData(
  schema: StandardSchemaV1,
  data: unknown
): { valid: boolean; data?: unknown; errors?: string } {
  const result = validate(schema, data);

  if (isSuccess(result)) {
    return {
      valid: true,
      data: result.value,
    };
  }

  if (isFailure(result)) {
    return {
      valid: false,
      errors: formatIssues(result.issues),
    };
  }

  return {
    valid: false,
    errors: 'Unknown validation error',
  };
}

/**
 * Demonstrates interchangeability between different validation libraries
 */
export function demonstrateInterchangeability(
  schemas: Array<{ name: string; schema: StandardSchemaV1 }>
): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log('Interchangeability Demo');
  console.log('='.repeat(60));

  console.log('\nThe SAME validateUserData function works with ALL libraries:');

  schemas.forEach(({ name, schema }) => {
    console.log(`\n📦 Testing with ${name}:`);
    const result = validateUserData(schema, validUserProfile);

    if (result.valid) {
      console.log(`   ✅ Validation succeeded using ${name}`);
      console.log(`   Schema vendor: ${schema['~standard'].vendor}`);
    } else {
      console.log(`   ❌ Validation failed using ${name}`);
      console.log(`   Errors: ${result.errors}`);
    }
  });

  console.log('\n' + '='.repeat(60));
  console.log('Key Takeaway:');
  console.log('='.repeat(60));
  console.log('The same validation logic works seamlessly across:');
  schemas.forEach(({ name }) => {
    console.log(`  • ${name}`);
  });
  console.log('\nThis demonstrates the power of Standard Schema!');
  console.log('You can switch libraries without changing your validation code.');
}

/**
 * Example of a service that can accept any Standard Schema
 */
export class UserService {
  constructor(private schema: StandardSchemaV1) {}

  createUser(data: unknown): unknown {
    const result = validate(this.schema, data);

    if (isSuccess(result)) {
      console.log(`\n✅ User created successfully using ${this.schema['~standard'].vendor}`);
      return result.value;
    }

    if (isFailure(result)) {
      throw new Error(`Validation failed:\n${formatIssues(result.issues)}`);
    }

    throw new Error('Unknown validation error');
  }

  getSchemaInfo(): { vendor: string; version: number } {
    return {
      vendor: this.schema['~standard'].vendor,
      version: this.schema['~standard'].version,
    };
  }
}

export function demonstrateServiceInterchangeability(
  schemas: Array<{ name: string; schema: StandardSchemaV1 }>
): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log('Service Interchangeability Demo');
  console.log('='.repeat(60));

  console.log('\nThe UserService class can use ANY validation library:');

  schemas.forEach(({ name, schema }) => {
    console.log(`\n📦 UserService with ${name}:`);
    const service = new UserService(schema);
    const info = service.getSchemaInfo();

    console.log(`   Vendor: ${info.vendor}`);
    console.log(`   Version: ${info.version}`);

    try {
      service.createUser(validUserProfile);
    } catch (error) {
      console.log(`   ❌ Error: ${error}`);
    }
  });
}
