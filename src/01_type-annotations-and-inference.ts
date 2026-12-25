// 1. TYPE ANNOTATIONS
// ------------------------------------------------

/*
Type annotations allow developers to explicitly specify the expected type of a variable, function parameter, or return value.

Syntax:
    variableName: type
*/

let username: string = "Alex";
let age: number = 25;
let isActive: boolean = true;

// Valid assignments

username = "John";
age = 30;
isActive = false;


// Invalid assignments

// username = 100;     // Type error
// age = "Thirty";     // Type error
// isActive = "Yes";   // Type error


console.log(username, age, isActive);


// 2. TYPE INFERENCE
// ------------------------------------------------

/*
Type inference is the ability of TypeScript to automatically determine a type based on the assigned value.

Explicit type annotations are not always required.
*/


let city = "Indore";      // Inferred as string
let population = 100000;  // Inferred as number
let isAvailable = true;   // Inferred as boolean


// Valid assignments

city = "Bhopal";
population = 200000;
isAvailable = false;


// Invalid assignments

// city = 123;             // Type error
// population = "Large";   // Type error
// isAvailable = 1;        // Type error


console.log(city, population, isAvailable);

// 3. DECLARATION WITHOUT INITIALIZATION
// ------------------------------------------------

/*
Type annotations are useful when a variable is declared before assigning its initial value.
*/


let email: string;

email = "alex@example.com";

console.log(email);


// 4. TYPE ANNOTATION VS TYPE INFERENCE
// ------------------------------------------------


// Explicit type annotation

let productName: string = "Laptop";


// Automatic type inference

let productPrice = 50000;


/*
Both approaches provide static type checking.

Type Annotation:
    The developer explicitly specifies the type.

Type Inference:
    TypeScript automatically determines the type.
*/


// 5. BEST PRACTICES
// ------------------------------------------------

/*
- Prefer type inference when the type is obvious.

- Use type annotations when explicit types improve
  readability or define an important contract.

- Avoid unnecessary or redundant type annotations.

- Type annotations are removed during compilation
  and do not affect JavaScript runtime behavior.
*/


// Makes this file an independent module and prevent global variable conflicts with other learning files.

export {};