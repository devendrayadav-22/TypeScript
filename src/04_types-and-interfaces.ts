//-----Typed Arrays----------
// Typed arrays restrict the types of elements that can be stored in an array.

let number: number[] = [10, 20, 30];
let names: string[] = ['Dev', 'Jatin'];

let price: Array<number> = [100, 200, 300];
// numbers.push("40"); // Type error

// Array containing multiple allowed types.

let values: (string | number)[] = ["Dev", 25];

//---Tuples----
// A tuple defines the expected number, order,and types of elements in an array.

let employee: [number, string, boolean] = [
    101, "Alex", true
];

// employee = ["Dev", 101, true]; // Type error

console.log(employee[1]);

// Tuples do not enforce a fixed length at runtime.
// Mutable tuples can still allow operations such as push().

//------Object------
// Object types define the expected structure and property types of an object.

let user: {
    id: number;
    name: string;
    isActive: boolean;
} = {
    id: 1,
    name: "Alex",
    isActive: true
};

// user.id = "101"; // Type error

//----OPTIONAL AND READONLY PROPERTIES-------
// ? makes a property optional.
// readonly prevents property reassignment through that type after initialization.

let product: {
    readonly id: number;
    name: string;
    description?: string;
} = {
    id: 101,
    name: "Laptop"
};

product.description = "Gaming laptop";

// product.id = 102; // Type error
// readonly provides compile-time protection It does not freeze the object at runtime.


//----Aliases-----
// A type alias creates a reusable name for an existing type or type structure.

type UserId = string | number;

type User = {
    id: UserId;
    name: string;
    email?: string;
};

const user1: User = {
    id: 101,
    name: "Alex"
};

const user2: User = {
    id: "USR102",
    name: "John"
};


//-----Union ----
// A union type allows a value to belong to any one of the specified types.
let identifier: string | number = 101;

identifier = "USR101";

// identifier = true; // Type error

type OrderStatus = "pending" | "shipped" | "delivered";

let orderStatus: OrderStatus = "pending";

orderStatus = "shipped";

//----- INTERSECTION TYPES----
// An intersection type combines multiple types. The resulting value must satisfy all the combined type requirements.

type PersonalDetails = {
    name: string;
    age: number;
};

type JobDetails = {
    designation: string;
    salary: number;
};
type Employee = PersonalDetails & JobDetails;

const employee1: Employee = {
    name: "Dev",
    age: 25,
    designation: "Developer",
    salary: 50000
};

//--------INTERFACES----
// An interface defines a reusable contract for an object's structure.

interface Product {
    readonly id: number;
    name: string;
    price: number;
    description?: string;
}

const laptop: Product = {
    id: 101,
    name: "Laptop",
    price: 50000
};

//Extending Interfaces
// An interface can inherit properties from another interface using extends.

interface ElectronicProduct extends Product {
    warranty: number;
}

const mobile: ElectronicProduct = {
    id: 102,
    name: "Mobile",
    price: 25000,
    warranty: 2
};

//-- DECLARATION MERGING----
// Multiple interface declarations with the same name can merge into a single interface.
// Type aliases do not support declaration merging.
interface Customer {
    name: string;
}

interface Customer {
    email: string;
}

const customer: Customer = {
    name: "Alex",
    email: "alex@example.com"
};

// TYPE ALIASES VS INTERFACES
/*
Both support:
    - Object structures
    - Optional properties
    - Readonly properties
    - Generics

Type aliases:
    - Support unions, intersections, and tuples.
    - Do not support declaration merging.

Interfaces:
    - Primarily describe object structures.
    - Support extends and declaration merging.

Both are valid choices for defining object types.
*/

//-----INDEX SIGNATURES----
// Index signatures define the types of property keys and values when property names are not known in advance.

interface StudentMarks {
    [subject: string]: number;
}

const marks: StudentMarks = {
    mathematics: 90,
    science: 85,
    english: 88
};

marks.computer = 95;

// marks.history = "Excellent"; // Type error

//---ENUMS---
// Enums define a collection of named constants.
// Unlike most TypeScript types, regular enums generate JavaScript code during compilation.

//Numeric Enum

enum Role{
    Admin,
    Developer,
    User
}

console.log(Role.Admin);
console.log(Role.Developer);
console.log(Role.User);

// String Enum
enum PaymentStatus {
    Pending = "PENDING",
    Success = "SUCCESS",
    Failed = "FAILED"
}

let payment: PaymentStatus = PaymentStatus.Success;

console.log(payment); // SUCCESS

// Literal Union as an Enum Alternative

type Theme = "light" | "dark" | "system";

let theme: Theme = "dark";

// 13. STRUCTURAL TYPING
// TypeScript checks type compatibility based on structure rather than type names.


interface Person {
    name: string;
}

const developer = {
    name: "Alex",
    skills: ["JavaScript", "TypeScript"]
};

const person: Person = developer;

console.log(person.name);


// 14. READONLY ARRAYS AND TUPLES
// Readonly arrays and tuples prevent mutation through their readonly types.


const scores: readonly number[] = [90, 80, 95];

// scores.push(100); // Type error
// scores[0] = 100;  // Type error

const coordinates: readonly [number, number] = [10, 20];

// coordinates[0] = 50; // Type error


export {};