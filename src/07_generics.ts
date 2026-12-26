/*
Generics allow us to create reusable components that work with different types while preserving type safety and type information.

T is a commonly used name for a generic type parameter, but any valid identifier can be used.
*/

// 1. WHY GENERICS?--------------------------
// Using any

function getValue(value: any): any {
    return value;
}

const result1 = getValue("TypeScript");

// result1 is any, so type information is lost.


// Using generics

function identity<T>(value: T): T {
    return value;
}

const result2 = identity<string>("TypeScript");
const result3 = identity<number>(100);

console.log(result2);
console.log(result3);

/*
Generics preserve the relationship between input types and output types.

Unlike any, generics maintain type safety.
*/


// 2. GENERIC TYPE INFERENCE-----------------------

/*
TypeScript can automatically infer generic type arguments from the values passed to a function.
*/

// Explicit type argument

const message = identity<string>("Hello");


// Inferred type argument

const count = identity(100);
const status = identity(true);

// identity<number>("Hello"); // Type error

/*
Explicit type arguments are not required when TypeScript can correctly infer the type.
*/


// 3. GENERIC FUNCTIONS------------------------
/*
Generic functions can operate on different types without duplicating their implementations.
*/

function getFirstElement<T>(items: T[]): T | undefined {
    return items[0];
}

const firstNumber = getFirstElement([10, 20, 30]);
const firstName = getFirstElement(["Alex", "John"]);

console.log(firstNumber); // 10
console.log(firstName);   // Alex

/*
The return type includes undefined because
the array may be empty.
*/


// Generic arrow function

const getLastElement = <T>(items: T[]): T | undefined => {
    return items[items.length - 1];
};

console.log(getLastElement([10, 20, 30])); // 30


// 4. MULTIPLE GENERIC TYPE PARAMETERS----------------------------
/*
A generic function can accept multiple type parameters to represent independent types.
*/

function createPair<T, U>(first: T, second: U): [T, U] {
    return [first, second];
}

const pair1 = createPair<string, number>("Alex", 25);
const pair2 = createPair(101, true);

console.log(pair1); // ["Alex", 25]
console.log(pair2); // [101, true]


// 5. GENERIC INTERFACES-------------------------
/*
Generic interfaces define reusable object structures that work with different types.
*/

interface ApiResponse<T> {
    success: boolean;
    data: T;
    message: string;
}

interface User {
    id: number;
    name: string;
}

const userResponse: ApiResponse<User> = {
    success: true,
    data: {
        id: 101,
        name: "Alex"
    },
    message: "User fetched successfully"
};

const numbersResponse: ApiResponse<number[]> = {
    success: true,
    data: [10, 20, 30],
    message: "Numbers fetched successfully"
};

console.log(userResponse.data.name);
console.log(numbersResponse.data);

/*
Generic interfaces are commonly used for API
responses, pagination, and reusable data models.
*/


// 6. GENERIC TYPE ALIASES--------------------
/*
Type aliases can also accept generic type parameters.
*/

type Nullable<T> = T | null;

let username: Nullable<string> = "Alex";

username = null;

let age: Nullable<number> = 25;

age = null;


// Generic object type

type KeyValuePair<K, V> = {
    key: K;
    value: V;
};

const product: KeyValuePair<number, string> = {
    key: 101,
    value: "Laptop"
};

console.log(product);


// 7. GENERIC CLASSES---------------------
/*
Generic classes allow properties and methods to work with a configurable type.
*/

class Storage<T> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
    }

    remove(item: T): void {
        this.items = this.items.filter(
            currentItem => currentItem !== item
        );
    }

    getAll(): T[] {
        return [...this.items];
    }
}

const numberStorage = new Storage<number>();

numberStorage.add(10);
numberStorage.add(20);
numberStorage.remove(10);

// numberStorage.add("Hello"); // Type error

console.log(numberStorage.getAll()); // [20]


const stringStorage = new Storage<string>();

stringStorage.add("JavaScript");
stringStorage.add("TypeScript");

console.log(stringStorage.getAll());

/*
The same class works with multiple types without losing type safety.
*/


// 8. GENERIC CONSTRAINTS------------------------------
/*
Generic constraints restrict the types that can be passed as generic type arguments.

The extends keyword is used to define constraints.
*/

function getLength<T extends { length: number }>(
    value: T
): number {
    return value.length;
}

console.log(getLength("TypeScript")); // 10
console.log(getLength([10, 20, 30])); // 3
console.log(getLength({ length: 5 })); // 5

// getLength(100); // Type error

/*
T must contain a length property of type number.

The constraint allows TypeScript to safely access the length property.
*/

// Constraint using an interface

interface Identifiable {
    id: number;
}

function getId<T extends Identifiable>(item: T): number {
    return item.id;
}

console.log(getId({
    id: 101,
    name: "Alex"
}));

// getId({ name: "Alex" }); // Type error


// 9. GENERIC CONSTRAINTS WITH keyof------------------------
/*
The keyof operator produces a union of valid property keys of a type.

It can be combined with generics to provide type-safe property access.
*/

function getProperty<T, K extends keyof T>(
    object: T,
    key: K
): T[K] {
    return object[key];
}

const employee = {
    id: 101,
    name: "Alex",
    salary: 50000
};

const employeeName = getProperty(employee, "name");
const employeeSalary = getProperty(employee, "salary");

console.log(employeeName);   // Alex
console.log(employeeSalary); // 50000

// getProperty(employee, "age"); // Type error

/*
T represents the object type.

K represents a valid property key of T.

T[K] represents the type of the selected property.

The keyof operator and indexed access types will be covered in the Advanced Types section.
*/


// 10. DEFAULT GENERIC TYPES----------------------
/*
Default generic types provide a fallback type when a type argument is omitted and cannot be inferred.
*/

interface Result<T = string> {
    success: boolean;
    data: T;
}

const defaultResult: Result = {
    success: true,
    data: "Operation completed"
};

const numericResult: Result<number> = {
    success: true,
    data: 100
};

console.log(defaultResult);
console.log(numericResult);


// Multiple generic parameters with defaults

type Response<T = unknown, E = string> = {
    data: T | null;
    error: E | null;
};

const response: Response<number> = {
    data: 100,
    error: null
};

/*
T uses the explicitly provided number type.
E uses its default string type.
*/


// 11. GENERICS VS UNION TYPES------------------------
/*
Union types allow a predefined set of types.

Generics preserve relationships between types
and allow reusable implementations.
*/

function processUnion(value: string | number): string | number {
    return value;
}

function processGeneric<T>(value: T): T {
    return value;
}

const unionResult = processUnion("Hello");
const genericResult = processGeneric("Hello");

/*
unionResult:
    string | number

genericResult:
    "Hello"

Generics preserve more specific type information
in this example.
*/


// 12. IMPORTANT NOTES-----------------------
/*
- Generics provide reusability and type safety.

- Generic type parameters are removed during
  compilation.

- Prefer generic type inference when possible.

- Use constraints when a generic implementation
  requires specific properties or capabilities.

- Use default generic types when a sensible
  fallback type is available.

- Avoid unnecessary generics when a regular
  type or union type is sufficient.

- Generics do not perform runtime validation.
*/


export {};
