import Joi from 'joi';
import { createStandardSchema } from '@standard-schema-poc/core';
import { joiAdapter } from './adapter.js';

/**
 * Address schema
 */
const addressSchema = Joi.object({
  street: Joi.string().required(),
  city: Joi.string().required(),
  zipCode: Joi.string().required(),
});

/**
 * Metadata schema
 */
const metadataSchema = Joi.object({
  theme: Joi.string().required(),
  notifications: Joi.boolean().required(),
});

/**
 * User Profile schema showcasing primitives, objects, arrays
 */
const userProfileSchema = Joi.object({
  id: Joi.number().required(),
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  age: Joi.number().optional(),
  isActive: Joi.boolean().required(),
  createdAt: Joi.date().required(),
  bio: Joi.string().optional(),
  tags: Joi.array().items(Joi.string()).required(),
  metadata: metadataSchema.required(),
  addresses: Joi.array().items(addressSchema).required(),
});

/**
 * Notification discriminated union
 * Joi doesn't have native discriminated union support, so we use alternatives
 */
const notificationSchema = Joi.alternatives().try(
  Joi.object({
    type: Joi.string().valid('email').required(),
    to: Joi.string().email().required(),
    subject: Joi.string().required(),
    body: Joi.string().required(),
  }),
  Joi.object({
    type: Joi.string().valid('sms').required(),
    phoneNumber: Joi.string().required(),
    message: Joi.string().required(),
  }),
  Joi.object({
    type: Joi.string().valid('push').required(),
    deviceId: Joi.string().required(),
    title: Joi.string().required(),
    content: Joi.string().required(),
  })
);

/**
 * Standard Schema wrapped versions
 */
export const UserProfileSchema = createStandardSchema(
  'joi',
  userProfileSchema,
  joiAdapter
);

export const NotificationSchema = createStandardSchema(
  'joi',
  notificationSchema,
  joiAdapter
);

/**
 * Type exports (Joi doesn't provide type inference like Zod/Yup, so we define them manually)
 */
export interface Address {
  street: string;
  city: string;
  zipCode: string;
}

export interface Metadata {
  theme: string;
  notifications: boolean;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  age?: number;
  isActive: boolean;
  createdAt: Date;
  bio?: string;
  tags: string[];
  metadata: Metadata;
  addresses: Address[];
}

export type Notification =
  | {
      type: 'email';
      to: string;
      subject: string;
      body: string;
    }
  | {
      type: 'sms';
      phoneNumber: string;
      message: string;
    }
  | {
      type: 'push';
      deviceId: string;
      title: string;
      content: string;
    };
