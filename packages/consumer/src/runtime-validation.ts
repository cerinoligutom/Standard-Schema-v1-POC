import { validate, isSuccess, isFailure, formatIssues } from '@standard-schema-poc/core';
import type { StandardSchemaV1 } from '@standard-schema-poc/core';
import {
  validUserProfile,
  invalidUserProfile,
  validEmailNotification,
  validSmsNotification,
  validPushNotification,
  invalidNotification,
} from './test-data.js';

/**
 * Demonstrates runtime validation using Standard Schema
 */
export function demonstrateRuntimeValidation(
  libraryName: string,
  userProfileSchema: StandardSchemaV1,
  notificationSchema: StandardSchemaV1
): void {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`Runtime Validation - ${libraryName}`);
  console.log('='.repeat(60));

  // Test valid user profile
  console.log('\n✅ Testing valid user profile:');
  const validResult = validate(userProfileSchema, validUserProfile);
  if (isSuccess(validResult)) {
    console.log('Validation succeeded!');
    console.log('Validated data:', JSON.stringify(validResult.value, null, 2));
  }

  // Test invalid user profile
  console.log('\n❌ Testing invalid user profile:');
  const invalidResult = validate(userProfileSchema, invalidUserProfile);
  if (isFailure(invalidResult)) {
    console.log('Validation failed as expected!');
    console.log('Errors:\n' + formatIssues(invalidResult.issues));
  }

  // Test discriminated union - email notification
  console.log('\n✅ Testing valid email notification:');
  const emailResult = validate(notificationSchema, validEmailNotification);
  if (isSuccess(emailResult)) {
    console.log('Email notification validated!');
    console.log('Data:', JSON.stringify(emailResult.value, null, 2));
  }

  // Test discriminated union - SMS notification
  console.log('\n✅ Testing valid SMS notification:');
  const smsResult = validate(notificationSchema, validSmsNotification);
  if (isSuccess(smsResult)) {
    console.log('SMS notification validated!');
    console.log('Data:', JSON.stringify(smsResult.value, null, 2));
  }

  // Test discriminated union - push notification
  console.log('\n✅ Testing valid push notification:');
  const pushResult = validate(notificationSchema, validPushNotification);
  if (isSuccess(pushResult)) {
    console.log('Push notification validated!');
    console.log('Data:', JSON.stringify(pushResult.value, null, 2));
  }

  // Test invalid notification
  console.log('\n❌ Testing invalid notification:');
  const invalidNotifResult = validate(notificationSchema, invalidNotification);
  if (isFailure(invalidNotifResult)) {
    console.log('Validation failed as expected!');
    console.log('Errors:\n' + formatIssues(invalidNotifResult.issues));
  }
}
