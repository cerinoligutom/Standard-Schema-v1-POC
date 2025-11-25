import * as yup from 'yup';
import { createStandardSchema } from '@standard-schema-poc/core';
import { yupAdapter } from './adapter.js';

/**
 * Address schema
 */
const addressSchema = yup.object({
  street: yup.string().required(),
  city: yup.string().required(),
  zipCode: yup.string().required(),
});

/**
 * Metadata schema
 */
const metadataSchema = yup.object({
  theme: yup.string().required(),
  notifications: yup.boolean().required(),
});

/**
 * User Profile schema showcasing primitives, objects, arrays
 */
const userProfileSchema = yup.object({
  id: yup.number().required(),
  name: yup.string().required(),
  email: yup.string().email().required(),
  age: yup.number().optional(),
  isActive: yup.boolean().required(),
  createdAt: yup.date().required(),
  bio: yup.string().optional(),
  tags: yup.array().of(yup.string().required()).required(),
  metadata: metadataSchema.required(),
  addresses: yup.array().of(addressSchema.required()).required(),
});

/**
 * Notification discriminated union
 * Note: Yup doesn't have native discriminated union support like Zod,
 * so we use .when() to conditionally validate based on the type field
 */
const notificationSchema = yup.object().shape({
  type: yup.string().oneOf(['email', 'sms', 'push']).required(),
  to: yup.string().when('type', {
    is: 'email',
    then: (schema) => schema.email().required(),
    otherwise: (schema) => schema.strip(),
  }),
  subject: yup.string().when('type', {
    is: 'email',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
  body: yup.string().when('type', {
    is: 'email',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
  phoneNumber: yup.string().when('type', {
    is: 'sms',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
  message: yup.string().when('type', {
    is: 'sms',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
  deviceId: yup.string().when('type', {
    is: 'push',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
  title: yup.string().when('type', {
    is: 'push',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
  content: yup.string().when('type', {
    is: 'push',
    then: (schema) => schema.required(),
    otherwise: (schema) => schema.strip(),
  }),
});

/**
 * Standard Schema wrapped versions
 */
export const UserProfileSchema = createStandardSchema(
  'yup',
  userProfileSchema,
  yupAdapter
);

export const NotificationSchema = createStandardSchema(
  'yup',
  notificationSchema,
  yupAdapter
);

/**
 * Type exports
 */
export type UserProfile = yup.InferType<typeof userProfileSchema>;
export type Notification = yup.InferType<typeof notificationSchema>;
export type Address = yup.InferType<typeof addressSchema>;
export type Metadata = yup.InferType<typeof metadataSchema>;
