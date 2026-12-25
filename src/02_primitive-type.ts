/*
TypeScript supports all JavaScript primitive types.

1. string
2. number
3. boolean
4. bigint
5. symbol
6. null
7. undefined

TypeScript adds static type checking to these types
without changing their runtime behavior.
*/

// 1. STRING
// ------------------------------------------------

/*
The string type represents textual values.
It supports single quotes, double quotes,and template literals.
*/

let firstName: string = "Alex";
let lastName: string = 'Smith';
let fullName: string = `${firstName} ${lastName}`;

// firstName = 100; // Type error

console.log(fullName);

// 2. NUMBER
// ------------------------------------------------

/*
The number type represents both integer and floating-point values.

TypeScript does not provide separate primitive types for integers, floats, or doubles.
*/

let age: number = 25;
let price: number = 499.99;
let negative: number = -100;

let hexadecimal: number = 0xff;  //0x hexadecimal prefix ff is actual number
let binary: number = 0b1010;  // 0b is prefix
let octal: number = 0o755; // 0o is prefix

let notANumber: number = NaN;
let infinity: number = Infinity;

console.log(0 / 0);       // NaN
console.log(typeof NaN);  // "number"

console.log(10 / 0);       // Infinity
console.log(-10 / 0);      // -Infinity
console.log(typeof Infinity); // "number"

// age = "25"; // Type error

console.log(age, price, negative);
console.log(hexadecimal);

// 3. BOOLEAN
// ------------------------------------------------

/*
The boolean type accepts only two values:
true and false.
*/

let isLoggedIn: boolean = true;
let isAdmin: boolean = false;

// isLoggedIn = 1;      // Type error
// isAdmin = "false";   // Type error

console.log(isLoggedIn, isAdmin);

// 4. BIGINT
// ------------------------------------------------

/*
The bigint type represents integers beyond the
safe integer range of the number type.

BigInt literals require an ES2020 or newer target.

The number and bigint types are not interchangeable.
*/

let largeNumber: bigint = 9007199254740993n;
let anotherBigInt: bigint = BigInt("123456789");

// largeNumber = 100; // Type error
// let result = largeNumber + 10; // Type error

let result: bigint = largeNumber + 10n;

console.log(result);

// 5. SYMBOL
// ------------------------------------------------

/*
The symbol type represents unique symbol values.

Every Symbol() call creates a distinct symbol,
even when the descriptions are identical.
*/

let id1: symbol = Symbol("id");
let id2: symbol = Symbol("id");

console.log(id1 === id2); // false

// id1 = "id"; // Type error

// 6. NULL
// ------------------------------------------------

/*
The null type represents the intentional absence
of a value.

With strictNullChecks enabled, null cannot be
assigned to other types unless explicitly allowed.
*/

let emptyValue: null = null;

// emptyValue = "Hello"; // Type error

let userName: string = "Alex";

// userName = null; // Type error

console.log(emptyValue);


// 7. UNDEFINED
// ------------------------------------------------

/*
The undefined type represents an undefined value.

With strictNullChecks enabled, undefined cannot
be assigned to other types unless explicitly allowed.
*/

let undefinedValue: undefined = undefined;

// undefinedValue = 100; // Type error

let userAge: number = 25;

// userAge = undefined; // Type error

console.log(undefinedValue);


// 8. STRICT NULL CHECKING
// ------------------------------------------------

/*
The strictNullChecks compiler option treats null
and undefined as distinct types.

It is automatically enabled when strict is true,
unless explicitly overridden.

To allow null or undefined alongside another type,
use a union type.
*/

let email: string | null = "alex@example.com";

email = null;

let phoneNumber: string | undefined;

phoneNumber = "1234567890";
phoneNumber = undefined;


// 9. PRIMITIVE TYPES VS WRAPPER TYPES
// ------------------------------------------------

/*
TypeScript provides lowercase primitive types
and uppercase wrapper object types.

Recommended primitive types:

    string
    number
    boolean
    bigint
    symbol

Wrapper object types:

    String
    Number
    Boolean
    BigInt
    Symbol

Always prefer lowercase primitive types when
working with primitive values.
*/

// Recommended

let message: string = "Hello";
let count: number = 10;
let status: boolean = true;


// Not recommended

let wrapperMessage: String = new String("Hello");
let wrapperCount: Number = new Number(10);
let wrapperStatus: Boolean = new Boolean(false);


// Primitive and wrapper object types are different.

// message = wrapperMessage; // Type error
// count = wrapperCount;     // Type error