// 1. USING GLOBAL DECLARATION TYPES
// ------------------------------------------------

/*
AppConfig is declared in 03-custom-types.d.ts.

Since that file contains global declarations,
AppConfig can be used without importing it.
*/

const config: AppConfig = {
    appName: "TypeScript Learning",
    version: "1.0.0",
    debug: true
};

console.log(config);


// 2. USING AMBIENT DECLARATIONS
// ------------------------------------------------

/*
TypeScript recognizes the following declarations
from 03-custom-types.d.ts:

    APP_VERSION
    formatCurrency()

However, their actual runtime implementations
have not been provided.
*/

// console.log(APP_VERSION);
// console.log(formatCurrency(1000, "INR"));

/*
The above statements pass type checking but
would cause runtime errors if the declared
values do not actually exist.
*/


// 3. DECLARATION MERGING
// ------------------------------------------------

/*
Declaration merging allows compatible declarations
with the same name to be combined by TypeScript.
*/

interface Employee {
    id: number;
    name: string;
}

interface Employee {
    department: string;
    salary: number;
}

const employee: Employee = {
    id: 101,
    name: "Alex",
    department: "IT",
    salary: 50000
};

console.log(employee);

/*
Both Employee interfaces are merged into
a single interface.

Conflicting property types are not allowed.

Type aliases do not support declaration merging.
*/


// 4. GLOBAL AUGMENTATION
// ------------------------------------------------

/*
Global augmentation allows existing global types
to be extended from within a module.
*/

declare global {
    interface AppConfig {
        environment?: "development" | "production";
    }
}

const application: AppConfig = {
    appName: "My Application",
    version: "1.0.0",
    debug: false,
    environment: "production"
};

console.log(application);

/*
Global augmentation modifies type information.

It does not automatically add runtime properties
or implementations to existing objects.
*/


// 5. THIRD-PARTY TYPE DEFINITIONS
// ------------------------------------------------

/*
Many npm packages include their own TypeScript
declaration files.

Packages without built-in declarations may have
community-maintained type definitions available
through the @types namespace.

Examples:

    npm install -D @types/node

    npm install -D @types/express

    npm install -D @types/lodash

Type definition packages provide type information,
not the actual runtime library.

Install the runtime package separately when needed.

Example:

    npm install lodash
    npm install -D @types/lodash

If a package already provides its own types,
a separate @types package is generally unnecessary.
*/


// 6. GENERATING DECLARATION FILES
// ------------------------------------------------

/*
Enable the following compiler option:

    "declaration": true

TypeScript will generate .d.ts files for
applicable TypeScript source files.

To generate only declaration files:

    "declaration": true,
    "emitDeclarationOnly": true

Declaration maps can also be generated using:

    "declarationMap": true

Declaration maps help editors navigate from
declarations to their original source files.

These options are especially useful when
developing reusable libraries and npm packages.
*/


export {};
