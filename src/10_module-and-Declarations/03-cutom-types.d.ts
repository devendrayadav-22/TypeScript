/*
Declaration files use the.d.ts extension.

They describe the types and signatures of existing
JavaScript values without providing implementations.

Declaration files are used by the TypeScript
compiler for type checking.

They do not generate JavaScript output.
*/


// 1. AMBIENT DECLARATIONS------------------------------------------------

/*
The declare keyword tells TypeScript that a value
exists outside the current TypeScript implementation.

It does not create the value at runtime.
*/

declare const APP_VERSION: string;

declare function formatCurrency(
    amount: number,
    currency: string
): string;


// 2. AMBIENT INTERFACES------------------------------------------------

/*
A declaration file without top-level imports or
exports can introduce global type declarations.
*/

interface AppConfig {
    appName: string;
    version: string;
    debug: boolean;
}


// 3. AMBIENT MODULE DECLARATIONS------------------------------------------------

/*
Ambient module declarations describe the types
of external modules that lack type definitions.
*/

declare module "example-logger" {
    export function log(message: string): void;

    export function error(message: string): void;
}

/*
The example-logger module is illustrative.

Declaring a module does not install it or provide
its actual JavaScript implementation.
*/


// 4. IMPORTANT NOTES ------------------------------------------------

/*
- Declaration files contain type information.

- They do not provide runtime implementations.

- The declare keyword does not create values.

- Incorrect declarations can cause runtime errors.

- Declaration files are commonly distributed
  with JavaScript and TypeScript libraries.
*/
