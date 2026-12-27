// 1. TYPE-ONLY IMPORTS -----------------------------------------------

/*
The import type syntax explicitly imports types.

Type-only imports are completely removed
from the generated JavaScript.
*/

import type {
    User,
    Role,
    ApiResponse
} from "./01_types.js";

const user: User = {
    id: 101,
    name: "Alex",
    email: "alex@example.com"
};

const role: Role = "admin";

const response: ApiResponse<User> = {
    success: true,
    data: user
};

console.log(response);
console.log(role);


// 2. MIXED IMPORTS ------------------------------------------------

/*
TypeScript allows runtime values and types
to be imported in the same import statement.
*/

import {
    API_URL,
    getUsername,
    type User as UserType
} from "./01_types.js";

const employee: UserType = {
    id: 102,
    name: "John",
    email: "john@example.com"
};

console.log(API_URL);
console.log(getUsername(employee));


// 3. TYPE-ONLY RE-EXPORTS ------------------------------------------------

/*
The export type syntax re-exports types
without generating runtime exports.
*/

export type { User, Role } from "./01_types.js";


// 4. IMPORT FILE EXTENSIONS------------------------------------------------

/*
In Node.js ESM projects using NodeNext, relative
imports generally require explicit file extensions.

Example:

    import type { User } from "./01-types.js";

Although the source file is 01-types.ts,
TypeScript can resolve the .js import to the
corresponding TypeScript source file.

The generated JavaScript retains the correct
.js extension for Node.js execution.
*/


// 5. VERBATIM MODULE SYNTAX
// ------------------------------------------------

/*
Compiler option:

    "verbatimModuleSyntax": true

With this option enabled:

- Type-only imports and exports are removed.

- Imports and exports without the type modifier
  are preserved according to the module syntax.

- Type-only symbols must use the type modifier.

This option also prevents TypeScript from silently
rewriting ESM syntax into CommonJS syntax.
*/
