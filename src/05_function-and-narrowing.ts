// TypeScript allows explicit types for function parameters and return values. Return types can also be inferred automatically.

function add(a: number, b: number): number{
    return a + b;
}

console.log(add(23, 27));
// add("10", 20); // Type error

// Return type inference
function multiply(a: number, b: number) {
    return a * b; // Inferred return type: number
}


// Arrow function
const subtract = (a: number, b: number): number => {
    return a - b;
};

// OPTIONAL, DEFAULT AND REST PARAMETERS

function greet(name: string, title?: string): string{
    return title? `Hello, ${title} ${name} ` : `Hello ${name}`
}
console.log("dev");
console.log("dev", "Mr.");

// Default parameter

function calculatePrice(price: number, tax: number = 18): number {
    return price + (price * tax) / 100;
}

console.log(calculatePrice(1000));

// Rest parameters must have an array or tuple type.

// function sum(...numbers: number[]): number{
//     return numbers.reduce((total, num) => total + num, 0);
// }

function sum(...numbers: number[]): number{
    return (
        numbers.reduce(function (total, num) {
           return total + num;
        },0)
    )
}
console.log(sum(10, 20, 30));

//  FUNCTION TYPE SIGNATURES

type Operation = (a: number, b: number) => number;

const addition: Operation = (a, b) => a + b;
const multiplication: Operation = (a, b) => a * b;

console.log(addition(10, 20));
console.log(multiplication(10, 20));

// Callback with a function type

function calculate(a: number, b: number, operation: Operation): number {
    return operation(a, b);
}
console.log(calculate(10, 20, addition));

// FUNCTION OVERLOADING
// Function overloading defines multiple valid call signatures for a single function.

// TypeScript supports multiple overload signatures, but only one function implementation.

// Overload signatures

function format(value: string): string;
function format(value: number): string;

// Implementation signature

function format(value: string | number): string {
    return typeof value === "number"
        ? value.toFixed(2)
        : value.toUpperCase();
}

console.log(format("typescript")); // TYPESCRIPT
console.log(format(100));          // 100.00

// format(true); // Type error

// TYPE NARROWING
// Type narrowing is the process of reducing a broad type to a more specific type using runtime checks and control flow analysis.

function printValue(value: string | number): void {
    if (typeof value === "string") {
        console.log(value.toUpperCase());
    } else {
        console.log(value.toFixed(2));
    }
}

printValue("hello");
printValue(100);
// Inside the if block, value is narrowed to string.
// Inside the else block, value is narrowed to number.

// BUILT-IN TYPE GUARDS
// Type guards are expressions that help TypeScript determine a more specific type.

// typeof Guard

function checkInput(input: unknown): void {
    if (typeof input === "string") {
        console.log(input.length);
    }
}

checkInput("TypeScript");


// instanceof Guard

function displayDate(value: Date | string): void {
    if (value instanceof Date) {
        console.log(value.toISOString());
    } else {
        console.log(value.toUpperCase());
    }
}

displayDate(new Date());


// in Operator Guard

type Developer = {
    name: string;
    programmingLanguage: string;
};

type Designer = {
    name: string;
    designTool: string;
};

function displaySkill(person: Developer | Designer): void {
    if ("programmingLanguage" in person) {
        console.log(person.programmingLanguage);
    } else {
        console.log(person.designTool);
    }
}

displaySkill({
    name: "Alex",
    programmingLanguage: "TypeScript"
});


// Equality Narrowing

function checkStatus(status: "success" | "failed"): void {
    if (status === "success") {
        console.log("Operation completed");
    } else {
        console.log("Operation failed");
    }
}

checkStatus("success");


// Null and Undefined Narrowing

function displayName(name: string | null | undefined): void {
    if (name !== null && name !== undefined) {
        console.log(name.toUpperCase());
    }
}

displayName("Alex");
displayName(null);

// CUSTOM TYPE GUARDS
// A custom type guard uses a type predicate to inform TypeScript about the type of a value.
function isString(value: unknown): value is string {
    return typeof value === "string";
}

function processInput(input: unknown): void {
    if (isString(input)) {
        console.log(input.toUpperCase());
    }
}

processInput("hello");
processInput(100);

//  TYPE ASSERTIONS
// Type assertions allow developers to specify a more precise type when they have additional knowledge about a value.
// Type assertions do not perform runtime validation or type conversion.
const response: unknown = "TypeScript";

const message = response as string;

console.log(message.toUpperCase());

let numberVal: any = "43";
let numericLength: number = (numberVal as string).length;

type Book = {
    name: string;
};

let bookString = '{"name" : "Last night"}';
let bookObject = JSON.parse(bookString) as Book;

console.log(bookObject);

const inputElement = document.getElementById("username") as HTMLInputElement;



// Alternative syntax
const anotherMessage = <string>response;

// Unsafe assertion
const rawValue: unknown = 100;
// Compiles but causes a runtime error if executed.
// console.log((rawValue as string).toUpperCase());

//  NON-NULL ASSERTION
// The non-null assertion operator (!) tells TypeScript that a value is neither null nor undefined. It does not perform any runtime checks.

function getUsername(): string | undefined {
    return "Alex";
}
const username = getUsername();

console.log(username!.toUpperCase());

// Safer approach

if (username !== undefined) {
    console.log(username.toUpperCase());
}

// Use non-null assertions only when the value is guaranteed to exist.

//  DISCRIMINATED UNIONS
// A discriminated union contains multiple types that share a common property with distinct literal values.

// TypeScript uses this property to narrow the type.

type SuccessResponse = {
    status: "success";
    data: string;
};

type ErrorResponse = {
    status: "error";
    message: string;
};

type ApiResponse = SuccessResponse | ErrorResponse;

function handleResponse(response: ApiResponse): void{
    if (response.status === "success") {
        console.log(response.data);
    }else {
        console.log(response.message); 
    }
}

handleResponse({
    status: "success",
    data : "User fetched successfully"
})

handleResponse({
    status: "error",
    message : "User not found"
})

// . EXHAUSTIVENESS CHECKING
// Exhaustiveness checking ensures that every possible member of a union type is handled.
// The never type helps detect unhandled cases during compilation.
type PaymentMethod = "cash" | "card" | "upi";

function processPayment(method: PaymentMethod): string {
    switch (method) {
        case "cash":
            return "Cash payment";

        case "card":
            return "Card payment";

        case "upi":
            return "UPI payment";

        default:
            const exhaustiveCheck: never = method;

            throw new Error(
                `Unhandled payment method: ${exhaustiveCheck}`
            );
    }
}

console.log(processPayment("upi"));

// If another value, such as "wallet", is added to PaymentMethod without adding a corresponding case TypeScript reports an error at exhaustiveCheck.

// ASSERTION FUNCTIONS

// Assertion functions narrow a value after successful validation and throw an error if validation fails.

function assertString(value: unknown): asserts value is string {
    if (typeof value !== "string") {
        throw new Error("Expected a string");
    }
}

const input: unknown = "TypeScript";

assertString(input);

console.log(input.toUpperCase());

// ASYNC FUNCTION RETURN TYPES
// Async functions return a Promise.
// TypeScript uses Promise<T> to describe the type of the resolved value.

async function fetchUsername() : Promise<string> {
    return "Dev";
}

async function displayUsername(): Promise < void> {
    const name = await fetchUsername();
    console.log(name);
    
}
displayUsername();




export {};