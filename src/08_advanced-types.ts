// 1. keyof OPERATOR------------------------------------
/*
The keyof operator produces a union of the property keys of an object type.
*/

interface User {
    id: number;
    name: string;
    email: string;
}

type UserKeys = keyof User;

// Equivalent to: "id" | "name" | "email"

let key: UserKeys = "name";

key = "email";

// key = "age"; // Type error


// 2. typeof TYPE OPERATOR- -----------------------------------------------

/*
In a type context, typeof extracts the static type of an existing variable or property.
*/

const product = {
    id: 101,
    name: "Laptop",
    price: 50000
};

type Product = typeof product;

const anotherProduct: Product = {
    id: 102,
    name: "Mobile",
    price: 25000
};

/*
JavaScript typeof:
    Returns a string representing a runtime type.

TypeScript typeof:
    Extracts a type at compile time.
*/


// Combining keyof and typeof

type ProductKeys = keyof typeof product;

// "id" | "name" | "price"


// 3. INDEXED ACCESS TYPES ------------------------------------------------

/*
Indexed access types extract the type of a specific property from another type.

Syntax: Type[Key]
*/

type UserId = User["id"];       // number
type UserName = User["name"];   // string

type UserValues = User[keyof User];

// string | number


// Extracting an array element type

type Products = {
    id: number;
    name: string;
}[];

type ProductItem = Products[number];

// { id: number; name: string }


// 4. MAPPED TYPES ------------------------------------------------

/*
Mapped types create new types by iterating over the property keys of an existing type.
*/

type Optional<T> = {
    [K in keyof T]?: T[K];
};

type OptionalUser = Optional<User>;

const partialUser: OptionalUser = {
    name: "Alex"
};


// Creating readonly properties

type Immutable<T> = {
    readonly [K in keyof T]: T[K];
};

const immutableUser: Immutable<User> = {
    id: 101,
    name: "Alex",
    email: "alex@example.com"
};

// immutableUser.name = "John"; // Type error


// Removing optional modifiers

type Mandatory<T> = {
    [K in keyof T]-?: T[K];
};


// Removing readonly modifiers

type Mutable<T> = {
    -readonly [K in keyof T]: T[K];
};

/*
Mapped type modifiers:

    ?         Adds optional modifier.
    -?        Removes optional modifier.
    readonly  Adds readonly modifier.
    -readonly Removes readonly modifier.
*/


// 5. CONDITIONAL TYPES ------------------------------------------------

/*
Conditional types select a type based on whether one type is assignable to another.

Syntax:

    T extends U ? TrueType : FalseType
*/

type IsString<T> = T extends string ? true : false;

type Result1 = IsString<string>;  // true
type Result2 = IsString<number>;  // false


// Practical example

type ApiResult<T> = T extends string
    ? { message: T }
    : { data: T };

const textResult: ApiResult<string> = {
    message: "Success"
};

const numberResult: ApiResult<number> = {
    data: 100
};


// Distributive conditional types

type ToArray<T> = T extends unknown ? T[] : never;

type ArrayResult = ToArray<string | number>;

// string[] | number[]

/*
Conditional types distribute over union members when the checked type is a naked type parameter.
*/


// 6. infer KEYWORD ------------------------------------------------

/*
The infer keyword declares a type variable inside a conditional type.

It allows TypeScript to extract type information from another type.
*/

type ElementType<T> = T extends (infer U)[]
    ? U
    : never;

type NumberElement = ElementType<number[]>; // number
type StringElement = ElementType<string[]>; // string


// Extracting a Promise's resolved value type

type PromiseValue<T> = T extends Promise<infer U>
    ? U
    : never;

type ResolvedType = PromiseValue<Promise<string>>;

// string


// Extracting a function return type

type FunctionReturn<T> =
    T extends (...args: any[]) => infer R
        ? R
        : never;

function getCount(): number {
    return 100;
}

type CountType = FunctionReturn<typeof getCount>;

// number


// 7. TEMPLATE LITERAL TYPES ------------------------------------------------

/*
Template literal types create string literal types using template literal syntax.
*/

type Direction = "left" | "right";
type Position = "top" | "bottom";

type Alignment = `${Position}-${Direction}`;

/*
Equivalent to:

    "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
*/

let alignment: Alignment = "top-left";

// alignment = "center-left"; // Type error


// Practical example

type HttpMethod = "GET" | "POST" | "DELETE";
type Resource = "users" | "products";

type ApiRoute = `${HttpMethod} /${Resource}`;

const route: ApiRoute = "GET /users";


// 8. CONST ASSERTIONS (as const) ------------------------------------------------

/*
A const assertion prevents literal type widening.

Object properties become readonly, and array literals become readonly tuples.
*/

const config = {
    environment: "production",
    port: 3000
} as const;

/*
Inferred type:

{
    readonly environment: "production";
    readonly port: 3000;
}
*/

// config.port = 4000; // Type error


const roles = ["admin", "developer", "user"] as const;

type Role = typeof roles[number];

// "admin" | "developer" | "user"

let currentRole: Role = "admin";

// currentRole = "manager"; // Type error

/*
as const provides compile-time restrictions.
It does not freeze objects at runtime.
*/


// 9. SATISFIES OPERATOR ------------------------------------------------

/*
The satisfies operator validates that an expression is compatible with a specified type without replacing its inferred type.
*/

type Color = "red" | "green" | "blue";

type RGB = [number, number, number];

const palette = {
    red: [255, 0, 0],
    green: "#00ff00",
    blue: [0, 0, 255]
} satisfies Record<Color, string | RGB>;

console.log(palette.green.toUpperCase());
console.log(palette.red[0]);

/*
TypeScript validates the object structure while preserving useful property-specific types.
*/


// Combining as const and satisfies

const settings = {
    environment: "production",
    port: 3000
} as const satisfies {
    environment: "development" | "production";
    port: number;
};

/*
as:
    Asserts a type.

satisfies:
    Checks type compatibility while retaining the expression's inferred type.

as const:
    Preserves literal types and adds readonly modifiers to literal object properties and array elements.
*/


/*
==================================================
                   UTILITY TYPES

TypeScript provides built-in utility type for transforming and extracting existing types.
*/

// 10. PARTIAL<T> ------------------------------------------------

/*
Makes all properties of a type optional.

Useful for update operations.
*/

type UpdateUser = Partial<User>;

const updates: UpdateUser = {
    name: "John"
};

function updateUser(user: User, changes: Partial<User>): User {
    return { ...user, ...changes };
}

const updatedUser = updateUser(
    {
        id: 101,
        name: "Alex",
        email: "alex@example.com"
    },
    {
        name: "John"
    }
);

console.log(updatedUser);


// 11. REQUIRED<T> ------------------------------------------------

/*
Makes all properties of a type required.
*/

interface Configuration {
    host?: string;
    port?: number;
}

const serverConfig: Required<Configuration> = {
    host: "localhost",
    port: 3000
};

// Both properties are now required.


// 12. READONLY<T> ------------------------------------------------

/*
Makes all top-level properties readonly.
*/

const readonlyUser: Readonly<User> = {
    id: 101,
    name: "Alex",
    email: "alex@example.com"
};

// readonlyUser.name = "John"; // Type error

/*
Readonly is shallow. Nested objects are not automatically made deeply readonly.
*/


// 13. PICK<T, K> ------------------------------------------------

/*
Creates a type by selecting specific properties from an existing type.
*/

type UserPreview = Pick<User, "id" | "name">;

const preview: UserPreview = {
    id: 101,
    name: "Alex"
};


// 14. OMIT<T, K> ------------------------------------------------

/*
Creates a type by removing specified properties from an existing type.
*/

type PublicUser = Omit<User, "email">;

const publicUser: PublicUser = {
    id: 101,
    name: "Alex"
};

/*
Pick selects required properties.

Omit excludes unwanted properties.
*/


// 15. RECORD<K, T> ------------------------------------------------

/*
Creates an object type with specified key types and value types.
*/

type Subject = "math" | "science" | "english";

const marks: Record<Subject, number> = {
    math: 90,
    science: 85,
    english: 88
};


// Dynamic keys

const stock: Record<string, number> = {
    laptop: 10,
    mobile: 20
};


// 16. EXCLUDE<T, U> ------------------------------------------------

/*
Removes union members that are assignable to U.
*/

type Status = "pending" | "success" | "failed";

type CompletedStatus = Exclude<Status, "pending">;

// "success" | "failed"


// 17. EXTRACT<T, U> ------------------------------------------------

/*
Keeps union members that are assignable to U.
*/

type AllowedTypes = string | number | boolean;

type NumericAndBoolean = Extract<
    AllowedTypes,
    number | boolean
>;

// number | boolean


// 18. NONNULLABLE<T> ------------------------------------------------

/*
Removes null and undefined from a type.
*/

type Input = string | number | null | undefined;

type ValidInput = NonNullable<Input>;

// string | number


// 19. RETURNTYPE<T> ------------------------------------------------

/*
Extracts the return type of a function type.
*/

function getUser() {
    return {
        id: 101,
        name: "Alex",
        isActive: true
    };
}

type UserResult = ReturnType<typeof getUser>;

/*
{
    id: number;
    name: string;
    isActive: boolean;
}
*/


// 20. PARAMETERS<T> ------------------------------------------------

/*
Extracts function parameter types as a tuple.
*/

function createUser(name: string, age: number): void {
    console.log(name, age);
}

type CreateUserParams = Parameters<typeof createUser>;

// [name: string, age: number]

const args: CreateUserParams = ["Alex", 25];

createUser(...args);


// 21. AWAITED<T> ------------------------------------------------

/*
Extracts the resolved value type of a Promise.

It also recursively unwraps nested Promise types.
*/

type ResolvedString = Awaited<Promise<string>>;

// string

type ResolvedNumber = Awaited<Promise<Promise<number>>>;

// number


// Practical example

async function fetchUser() {
    return {
        id: 101,
        name: "Alex"
    };
}

type FetchedUser = Awaited<ReturnType<typeof fetchUser>>;

// { id: number; name: string }


// 22. STRING MANIPULATION UTILITY TYPES ------------------------------------------------

/*
TypeScript provides built-in utility types for transforming string literal types.
*/

type Upper = Uppercase<"hello">;       // "HELLO"
type Lower = Lowercase<"HELLO">;       // "hello"
type Capital = Capitalize<"hello">;    // "Hello"
type Uncapital = Uncapitalize<"Hello">; // "hello"


// 23. COMBINING UTILITY TYPES ------------------------------------------------

/*
Multiple utility types can be combined to create more specific type transformations.
*/

interface Employee {
    readonly id: number;
    name: string;
    email: string;
    salary: number;
}


// Allow partial updates except for id.

type EmployeeUpdate = Partial<Omit<Employee, "id">>;

const employeeChanges: EmployeeUpdate = {
    salary: 60000
};


// Select properties and make them readonly.

type EmployeeSummary = Readonly<
    Pick<Employee, "id" | "name">
>;

const summary: EmployeeSummary = {
    id: 101,
    name: "Alex"
};


// 24. IMPORTANT NOTES ------------------------------------------------

/*
- keyof extracts property keys.

- typeof extracts an existing value's static type.

- Indexed access types extract property types.

- Mapped types transform existing types.

- Conditional types select types based on conditions.

- infer extracts type information within
  conditional types.

- Utility types reduce repetitive type definitions.

- Advanced types operate at compile time and
  do not perform runtime validation.

- Prefer built-in utility types over unnecessary
  custom implementations.
*/


export {};
