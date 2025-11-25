/**
 * Test data for validation examples
 */

export const validUserProfile = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  age: 30,
  isActive: true,
  createdAt: new Date('2024-01-01'),
  bio: 'Software developer',
  tags: ['developer', 'typescript', 'nodejs'],
  metadata: {
    theme: 'dark',
    notifications: true,
  },
  addresses: [
    {
      street: '123 Main St',
      city: 'New York',
      zipCode: '10001',
    },
    {
      street: '456 Oak Ave',
      city: 'Boston',
      zipCode: '02101',
    },
  ],
};

export const invalidUserProfile = {
  id: 'not-a-number', // should be number
  name: 'Jane Doe',
  email: 'invalid-email', // invalid email format
  isActive: 'yes', // should be boolean
  createdAt: 'not-a-date', // should be Date
  tags: ['developer', 123], // should be string array
  metadata: {
    theme: 'light',
    // missing notifications field
  },
  addresses: [
    {
      street: '789 Elm St',
      // missing city and zipCode
    },
  ],
};

export const validEmailNotification = {
  type: 'email' as const,
  to: 'recipient@example.com',
  subject: 'Test Email',
  body: 'This is a test email notification',
};

export const validSmsNotification = {
  type: 'sms' as const,
  phoneNumber: '+1234567890',
  message: 'Test SMS',
};

export const validPushNotification = {
  type: 'push' as const,
  deviceId: 'device-123',
  title: 'Test Push',
  content: 'This is a test push notification',
};

export const invalidNotification = {
  type: 'email' as const,
  to: 'invalid-email', // invalid email format
  subject: 'Test',
  // missing body field
};
