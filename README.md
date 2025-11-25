# Standard Schema v1 POC

A proof-of-concept demonstrating [Standard Schema](https://standardschema.dev/) with multiple validation libraries.

## Overview

This monorepo showcases how Standard Schema provides a unified interface for different validation libraries, enabling:

- **Interchangeability**: Switch between validation libraries without changing your code
- **Type Safety**: Full TypeScript support with type inference
- **Consistency**: Uniform error handling and validation API
- **Flexibility**: Use your preferred validation library while maintaining compatibility

## Libraries Implemented

This POC includes adapters and schemas for:

- **Zod v3** - Popular TypeScript-first validation library
- **Zod v4** - Latest version of Zod
- **Yup** - Object schema validation
- **Joi** - Powerful validation library
- **Valibot** - Modular and lightweight validation

## Project Structure

```text
packages/
├── core/          # Standard Schema adapter implementation
├── zod-v3/        # Zod v3 schemas and adapter
├── zod-v4/        # Zod v4 schemas and adapter
├── yup/           # Yup schemas and adapter
├── joi/           # Joi schemas and adapter
├── valibot/       # Valibot schemas and adapter
└── consumer/      # Demo showcasing all features
```

## Schema Examples

Each library implements identical schemas:

### User Profile Schema

Demonstrates primitives, objects, and arrays:

- **Primitives**: `id`, `name`, `email`, `age?`, `isActive`, `createdAt`, `bio?`
- **Arrays**: `tags` (array of strings), `addresses` (array of objects)
- **Objects**: `metadata` object with nested properties

### Notification Schema

Demonstrates discriminated unions:

- **Email**: `{ type: 'email', to, subject, body }`
- **SMS**: `{ type: 'sms', phoneNumber, message }`
- **Push**: `{ type: 'push', deviceId, title, content }`

## Getting Started

### Prerequisites

- Node.js v20+
- pnpm

### Installation

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build
```

### Run the Demo

```bash
cd packages/consumer
pnpm start
```

The demo showcases:

1. **Runtime Validation** - Valid and invalid data examples
2. **Type Inference** - TypeScript type extraction from schemas
3. **Error Handling** - Consistent error handling across libraries
4. **Interchangeability** - Same code working with different libraries

### Output Files

After running the demo, validation results are automatically written to `packages/consumer/output/`:

- **consolidated-output.txt** - Complete output from all libraries
- **zod-v3-output.txt** - Zod v3 validation results only
- **zod-v4-output.txt** - Zod v4 validation results only
- **yup-output.txt** - Yup validation results only
- **joi-output.txt** - Joi validation results only
- **valibot-output.txt** - Valibot validation results only

These files make it easy to compare how each library handles the same validation scenarios.

## Usage Example

```typescript
import { validate, isSuccess } from '@standard-schema-poc/core';
import { UserProfileSchema } from '@standard-schema-poc/zod-v3';
// or any other library: zod-v4, yup, joi, valibot, typia

const data = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  isActive: true,
  createdAt: new Date(),
  tags: ['developer'],
  metadata: { theme: 'dark', notifications: true },
  addresses: []
};

const result = validate(UserProfileSchema, data);

if (isSuccess(result)) {
  console.log('Valid!', result.value);
} else {
  console.log('Errors:', result.issues);
}
```

## Key Features

### Simple Adapter Pattern

The core package provides a simple adapter that wraps validation libraries:

```typescript
export function createStandardSchema<TSchema, Input, Output>(
  vendor: string,
  schema: TSchema,
  adapter: ValidationAdapter<TSchema, Input, Output>
): StandardSchemaV1<Input, Output>
```

### Type Inference

Extract types from any Standard Schema:

```typescript
import type { InferOutput } from '@standard-schema-poc/core';

type UserProfile = InferOutput<typeof UserProfileSchema>;
```

### Error Handling

Consistent error format across all libraries:

```typescript
interface StandardSchemaV1Issue {
  message: string;
  path?: ReadonlyArray<string | number>;
}
```

## Development

```bash
# Build all packages
pnpm build

# Watch mode for development
pnpm dev

# Clean build artifacts
pnpm clean
```

## Technical Details

- **TypeScript**: v5.7.2 with strict mode enabled
- **Build Tool**: Vite for fast builds
- **Package Manager**: pnpm with workspaces
- **Module System**: ESM
- **Target**: ES2022

## License

MIT

## Learn More

- [Standard Schema Specification](https://standardschema.dev/)
- [Zod](https://zod.dev/)
- [Yup](https://github.com/jquense/yup)
- [Joi](https://joi.dev/)
- [Valibot](https://valibot.dev/)
