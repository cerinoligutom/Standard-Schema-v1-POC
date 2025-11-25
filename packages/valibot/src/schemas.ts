import * as v from 'valibot';
import { createStandardSchema } from '@standard-schema-poc/core';
import { valibotAdapter } from './adapter.js';

/**
 * Address schema
 */
const addressSchema = v.object({
  street: v.string(),
  city: v.string(),
  zipCode: v.string(),
});

/**
 * Metadata schema
 */
const metadataSchema = v.object({
  theme: v.string(),
  notifications: v.boolean(),
});

/**
 * User Profile schema showcasing primitives, objects, arrays
 */
const userProfileSchema = v.object({
  id: v.number(),
  name: v.string(),
  email: v.pipe(v.string(), v.email()),
  age: v.optional(v.number()),
  isActive: v.boolean(),
  createdAt: v.date(),
  bio: v.optional(v.string()),
  tags: v.array(v.string()),
  metadata: metadataSchema,
  addresses: v.array(addressSchema),
});

/**
 * Notification discriminated union
 */
const notificationSchema = v.variant('type', [
  v.object({
    type: v.literal('email'),
    to: v.pipe(v.string(), v.email()),
    subject: v.string(),
    body: v.string(),
  }),
  v.object({
    type: v.literal('sms'),
    phoneNumber: v.string(),
    message: v.string(),
  }),
  v.object({
    type: v.literal('push'),
    deviceId: v.string(),
    title: v.string(),
    content: v.string(),
  }),
]);

/**
 * Standard Schema wrapped versions
 */
export const UserProfileSchema = createStandardSchema(
  'valibot',
  userProfileSchema,
  valibotAdapter
);

export const NotificationSchema = createStandardSchema(
  'valibot',
  notificationSchema,
  valibotAdapter
);

/**
 * Type exports
 */
export type UserProfile = v.InferOutput<typeof userProfileSchema>;
export type Notification = v.InferOutput<typeof notificationSchema>;
export type Address = v.InferOutput<typeof addressSchema>;
export type Metadata = v.InferOutput<typeof metadataSchema>;
