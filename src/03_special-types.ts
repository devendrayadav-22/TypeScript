// 1. ANY----------

// The any type allows a variable to hold a value
// of any type.
// It disables most TypeScript type checking for
// that value

let data: any = "Hello";

data = 100;
data = true;
data = { name: 'alex' };
data = [10, 20, 30];
data.toUppercase();

// console.log(data);

// UNKNOWN Type --------------

// The unknown type can hold a value of any type, but it requires type checking before performing type-specific operations.

// It is a type-safe alternative to any.


let userInput: unknown = "TypeScript";

userInput = 100;
userInput = true;
userInput = "Hello";

// userInput.toUpperCase(); // Type error
// Type checking before accessing methods.

if (typeof userInput === "string") {
    console.log(userInput.toUpperCase());
}

// --- NEVER---------------
// The never type represents values that can never occur.
// It is commonly used for functions that never complete normally

//1: Function that always throws an error.

function throwError(message: string): never {
    throw new Error(message);
}

// throwError("Something went wrong");

//2 : Function that runs indefinitely
function infiniteLoop(): never {
    while (true) {
        //infinite execution
    }
}
// infiniteLoop()

// let impossible: never = 100;       // Type error
// let impossible: never = "Hello";   // Type error
// let impossible: never = undefined; // Type error

// ---VOID type------------------------------

// The void type is commonly used as the return type of functions that do not return a meaningful value.

function greet(name: string): void {
    console.log(`Hello, ${name}`);
}

greet("Alex");


// Explicit return without a value.

function displayMessage(): void {
    console.log("Welcome to TypeScript");
    return;
}

displayMessage();


// Returning a value from a void function.

function printMessage(): void {
    console.log("Hello");

    // return "Hello"; // Type error
}


// LITERAL TYPES
// ------------------------------------------------

/*
Literal types restrict a value to a specific string, number, or boolean value rather than allowing the entire primitive type.
*/

let direction: "left" = "left";
let statusCode: 200 = 200;
let isEnabled: true = true;

// direction = "right"; // Type error
// statusCode = 404;    // Type error
// isEnabled = false;   // Type error


// Literal Types with Union Types

/*
Combining literal types with unions allows a predefined set of valid values.
*/

let status: "pending" | "success" | "failed" = "pending";

status = "success";

// status = "completed"; // Type error

console.log(status);


// Literal Type Inference

let language = "TypeScript";   // Inferred as string
const framework = "React";    // Inferred as "React"

let version = 10;             // Inferred as number
const maxRetries = 3;          // Inferred as 3

/*
TypeScript generally infers broader primitive types for let declarations and literal types for const declarations initialized with
primitive literals.
*/

let subs: number | string = 10  // '1M'

const orders = ['12', '20', '24', '43']

let currentorder : string | undefined;
for (let order of orders) {
    if (order == '28') {
        currentorder = order;
        break;
    }
    currentorder = '11';
}
console.log(currentorder);