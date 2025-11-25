import { z } from 'zod';
import { createStandardSchema } from '@standard-schema-poc/core';
import { zodAdapter } from './adapter.js';

/**
 * Address schema
 */
const addressSchema = z.object({
  street: z.string(),
  city: z.string(),
  zipCode: z.string(),
});

/**
 * Metadata schema
 */
const metadataSchema = z.object({
  theme: z.string(),
  notifications: z.boolean(),
});

/**
 * User Profile schema showcasing primitives, objects, arrays
 */
const userProfileSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  age: z.number().optional(),
  isActive: z.boolean(),
  createdAt: z.date(),
  bio: z.string().optional(),
  tags: z.array(z.string()),
  metadata: metadataSchema,
  addresses: z.array(addressSchema),
});

/**
 * Notification discriminated union
 */
const notificationSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('email'),
    to: z.string().email(),
    subject: z.string(),
    body: z.string(),
  }),
  z.object({
    type: z.literal('sms'),
    phoneNumber: z.string(),
    message: z.string(),
  }),
  z.object({
    type: z.literal('push'),
    deviceId: z.string(),
    title: z.string(),
    content: z.string(),
  }),
]);

/**
 * Standard Schema wrapped versions
 */
export const UserProfileSchema = createStandardSchema(
  'zod-v4',
  userProfileSchema,
  zodAdapter
);

export const NotificationSchema = createStandardSchema(
  'zod-v4',
  notificationSchema,
  zodAdapter
);

/**
 * Type exports
 */
export type UserProfile = z.infer<typeof userProfileSchema>;
export type Notification = z.infer<typeof notificationSchema>;
export type Address = z.infer<typeof addressSchema>;
export type Metadata = z.infer<typeof metadataSchema>;
