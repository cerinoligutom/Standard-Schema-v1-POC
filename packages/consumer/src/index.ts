import * as zodV3 from '@standard-schema-poc/zod-v3';
import * as zodV4 from '@standard-schema-poc/zod-v4';
import * as yup from '@standard-schema-poc/yup';
import * as joi from '@standard-schema-poc/joi';
import * as valibot from '@standard-schema-poc/valibot';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

import { demonstrateRuntimeValidation } from './runtime-validation.js';
import { demonstrateTypeInference, demonstrateGenericValidator } from './type-inference.js';
import { demonstrateErrorHandling } from './error-handling.js';
import {
  demonstrateInterchangeability,
  demonstrateServiceInterchangeability,
} from './interchangeability.js';

// Output capture
let consolidatedOutput = '';
const libraryOutputs: Map<string, string> = new Map();
let currentLibrary: string | null = null;

// Override console.log to capture output
const originalLog = console.log;
console.log = (...args: unknown[]) => {
  const message = args.map(arg => String(arg)).join(' ');
  consolidatedOutput += message + '\n';

  if (currentLibrary) {
    const existing = libraryOutputs.get(currentLibrary) || '';
    libraryOutputs.set(currentLibrary, existing + message + '\n');
  }

  originalLog(...args);
};

function startLibraryCapture(libraryName: string) {
  currentLibrary = libraryName;
  if (!libraryOutputs.has(libraryName)) {
    libraryOutputs.set(libraryName, '');
  }
}

function endLibraryCapture() {
  currentLibrary = null;
}

function writeOutputFiles() {
  const outputDir = join(process.cwd(), 'output');
  mkdirSync(outputDir, { recursive: true });

  // Write consolidated output
  writeFileSync(join(outputDir, 'consolidated-output.txt'), consolidatedOutput, 'utf-8');
  originalLog(`\n✅ Consolidated output written to: output/consolidated-output.txt`);

  // Write individual library outputs
  for (const [library, output] of libraryOutputs.entries()) {
    const fileName = `${library.toLowerCase().replace(/\s+/g, '-')}-output.txt`;
    writeFileSync(join(outputDir, fileName), output, 'utf-8');
    originalLog(`✅ ${library} output written to: output/${fileName}`);
  }

  originalLog(`\n📁 All output files saved in: output/`);
}

/**
 * Main demo function
 */
function runDemo() {
  console.log('\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                                                            ║');
  console.log('║           Standard Schema POC Demonstration                ║');
  console.log('║                                                            ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  // Collect all schemas for interchangeability demos
  const allSchemas = [
    { name: 'Zod v3', schema: zodV3.UserProfileSchema },
    { name: 'Zod v4', schema: zodV4.UserProfileSchema },
    { name: 'Yup', schema: yup.UserProfileSchema },
    { name: 'Joi', schema: joi.UserProfileSchema },
    { name: 'Valibot', schema: valibot.UserProfileSchema },
  ];

  // 1. Runtime Validation Examples
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                  1. RUNTIME VALIDATION                     ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  startLibraryCapture('Zod v3');
  demonstrateRuntimeValidation('Zod v3', zodV3.UserProfileSchema, zodV3.NotificationSchema);
  endLibraryCapture();

  startLibraryCapture('Zod v4');
  demonstrateRuntimeValidation('Zod v4', zodV4.UserProfileSchema, zodV4.NotificationSchema);
  endLibraryCapture();

  startLibraryCapture('Yup');
  demonstrateRuntimeValidation('Yup', yup.UserProfileSchema, yup.NotificationSchema);
  endLibraryCapture();

  startLibraryCapture('Joi');
  demonstrateRuntimeValidation('Joi', joi.UserProfileSchema, joi.NotificationSchema);
  endLibraryCapture();

  startLibraryCapture('Valibot');
  demonstrateRuntimeValidation('Valibot', valibot.UserProfileSchema, valibot.NotificationSchema);
  endLibraryCapture();

  // 2. Type Inference Examples
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                   2. TYPE INFERENCE                        ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  demonstrateTypeInference('Zod v3', zodV3.UserProfileSchema);
  demonstrateTypeInference('Yup', yup.UserProfileSchema);
  demonstrateTypeInference('Valibot', valibot.UserProfileSchema);

  demonstrateGenericValidator('Zod v3', zodV3.UserProfileSchema);
  demonstrateGenericValidator('Joi', joi.UserProfileSchema);

  // 3. Error Handling Examples
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                   3. ERROR HANDLING                        ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  demonstrateErrorHandling('Zod v3', zodV3.UserProfileSchema);
  demonstrateErrorHandling('Valibot', valibot.UserProfileSchema);

  // 4. Interchangeability Examples
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                 4. INTERCHANGEABILITY                      ║');
  console.log('╚════════════════════════════════════════════════════════════╝');

  demonstrateInterchangeability(allSchemas);
  demonstrateServiceInterchangeability(allSchemas);

  // Summary
  console.log('\n\n');
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║                        SUMMARY                             ║');
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log('\n✅ Successfully demonstrated Standard Schema with:');
  console.log('   • Zod v3 & v4');
  console.log('   • Yup');
  console.log('   • Joi');
  console.log('   • Valibot');
  console.log('\n📋 Features showcased:');
  console.log('   • Runtime validation');
  console.log('   • Type inference');
  console.log('   • Consistent error handling');
  console.log('   • Library interchangeability');
  console.log('   • Primitives, objects, arrays');
  console.log('   • Discriminated unions');
  console.log('\n🎯 Key Benefits:');
  console.log('   • Write validation logic once');
  console.log('   • Switch libraries without code changes');
  console.log('   • Consistent API across all libraries');
  console.log('   • Full TypeScript type safety');
  console.log('\n');

  // Write output files
  writeOutputFiles();
}

// Run the demo
runDemo();

export {
  demonstrateRuntimeValidation,
  demonstrateTypeInference,
  demonstrateGenericValidator,
  demonstrateErrorHandling,
  demonstrateInterchangeability,
  demonstrateServiceInterchangeability,
};
