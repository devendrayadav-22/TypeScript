
# TypeScript Learning

A structured TypeScript learning repository covering fundamental
to advanced TypeScript concepts with theoretical explanations,
practical examples, and type-safe implementations.

This repository is designed for developers who already understand
JavaScript and want to learn TypeScript.

## Topics Covered

| No. | Topic | Concepts |
| --- | --- | --- |
| 01 | Introduction and Setup | Installation, compiler, tsconfig, project setup |
| 02 | Type System | Type annotations, inference, primitive types, special types, literal types |
| 03 | Types and Interfaces | Arrays, tuples, objects, enums, unions, intersections, interfaces |
| 04 | Functions and Narrowing | Function types, overloading, type guards, assertions, narrowing |
| 05 | Classes | Access modifiers, abstract classes, parameter properties, overriding |
| 06 | Generics | Generic functions, interfaces, classes, constraints, default types |
| 07 | Advanced Types | keyof, typeof, mapped types, conditional types, infer, utility types |
| 08 | Modules and Declarations | Type imports, exports, declaration files, module resolution |

## Technologies Used

- TypeScript
- JavaScript
- Node.js (v24.16.0)
- npm
- Git and GitHub

## Prerequisites

- Basic knowledge of JavaScript
- Node.js and npm installed
- A code editor such as Visual Studio Code

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Compile TypeScript

```bash
npm run build
```

### 3. Run Compiled JavaScript

```bash
node dist/02-type-system.js
```

### 4. Type Checking

```bash
npm run typecheck
```

### 5. Watch Mode

```bash
npm run dev
```

## Project Structure

```text
TypeScript/
├── src/
│   ├── 02-type-system.ts
│   ├── 03-types-and-interfaces.ts
│   ├── 04-functions-and-narrowing.ts
│   ├── 05-classes.ts
│   ├── 06-generics.ts
│   ├── 07-advanced-types.ts
│   └── 08-modules-and-declarations/
├── .gitignore
├── intro.txt
├── setup.txt
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Compiler Configuration

The project uses TypeScript with the following configuration:

- Target: ES2024
- Module System: NodeNext
- Module Resolution: NodeNext
- Strict Type Checking
- Declaration File Generation
- Source Maps
- Source Directory: src/
- Output Directory: dist/

## Learning Approach

- Focus on TypeScript-specific concepts.
- Understand theory through code comments.
- Learn through practical and executable examples.
- Understand compile-time errors and type safety.
- Avoid unnecessary repetition of JavaScript fundamentals.
- Maintain organized notes for future revision.

## Learning Objectives

- Understand TypeScript's static type system.
- Write reusable and type-safe code.
- Work effectively with interfaces and generics.
- Understand advanced type transformations.
- Configure TypeScript projects for Node.js.
- Apply TypeScript concepts in real-world applications.

## Official Resources

- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [TypeScript Playground](https://www.typescriptlang.org/play)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [npm Documentation](https://docs.npmjs.com/)

## Repository Purpose

This repository serves as a personal learning resource and
revision reference for TypeScript, covering core concepts
from fundamentals to advanced types.

---

Happy Coding!