// TypeScript allows explicit types for class properties, constructor parameters, and methods.
// With strictPropertyInitialization enabled, required properties must be initialized properly.
// Explicit typing (Annotation): Jab aap khud type likh dete ho.
class User {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    getDetails(): string{
        return `${this.name} - ${this.age}`;
    }
}
const user = new User("Dev", 25);
console.log(user.getDetails());

// -- Access Modifiers
/*
TypeScript provides three access modifiers:

public:
    Accessible from anywhere.

private:
    Accessible only within the declaring class.

protected:
    Accessible within the declaring class
    and its subclasses.

Class members are public by default.
*/

class Employee{
    public name: string;
    private salary: number;
    protected department: string;

    constructor(name: string, salary: number, department: string) {
        this.name = name;
        this.salary = salary;
        this.department = department;
    }
    public getSalary(): number{
        return this.salary;
    }
}
const employee = new Employee("Jatin", 5000000, "IT");

console.log(employee.name);
console.log(employee.getSalary());

// employee.salary;     // Type error
// employee.department; // Type error


class Developer extends Employee{
    getDepartment(): string{
        return this.department;
    }
    // getSalaryDirectly(): number {
    //     return this.salary; // Type error
    // }

}

const developer = new Developer("Khushi", 60000, "Engineering");
console.log(developer.getDepartment());

// PRIVATE VS JAVASCRIPT PRIVATE FIELDS
// TypeScript private provides compile-time access restrictions.
// JavaScript #private fields provide runtime privacy.
// TypeScript's private modifier is removed during /compilation, whereas #private fields retain their runtime access restrictions.

class Account {
    private accountNumber: number = 101;
    #pin: number = 1234;

    verifyPin(pin: number): boolean{
        return this.#pin === pin;
    }
}

const account = new Account();
console.log(account.verifyPin(1234)); // true
// account.accountNumber; // Type error
// account.#pin;          // Invalid private field access

//READONLY PROPERTIES
// Readonly properties can be initialized at declaration or inside the constructor of the declaring class.

// They cannot be reassigned afterward through their readonly type.

class Product {
    readonly id: number;
    name: string;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
}

const product = new Product(101, "Laptop");

product.name = "Gaming Laptop";

// product.id = 102; // Type error

// PARAMETER PROPERTIES
// Parameter properties allow constructor parameters to declare and initialize class properties directly.

// Use public, private, protected, or readonly before a constructor parameter.

// Traditional approach

class Customer {
    name: string;
    email: string;

    constructor(name: string, email: string) {
        this.name = name;
        this.email = email;
    }
}
// Parameter properties approach

class Student {
    constructor(
        public name: string,
        private marks: number,
        public readonly id: number
    ) {}

    getMarks(): number {
        return this.marks;
    }
}

const student = new Student("Alex", 90, 101);

console.log(student.name);
console.log(student.getMarks());
console.log(student.id);

// ABSTRACT CLASSES
// An abstract class cannot be instantiated directly.
// Instantiated ka matlab hota hai kisi class ka real object (new ClassName()) banana memory mein.
// It can contain abstract members without implementations and concrete members with implementations.

// Concrete subclasses must implement inherited abstract members.

abstract class  Shape {
    constructor(public name: string) { }
    abstract calculateArea(): number;
    displayName(): void{
        console.log(this.name);
        
    }
}

class Circle extends Shape{
    constructor(public radius: number) {
        super("Circle");
    }
    calculateArea(): number {
        return Math.PI * this.radius ** 2;
    }
}

class Rectangle extends Shape{
    constructor(public width:number, public height: number
    ) {
        super("Rectangle")
    }
    calculateArea(): number {
        return this.width * this.height;
    }
}

const circle = new Circle(5);
const rectangle = new Rectangle(10, 20);

circle.displayName();

console.log(circle.calculateArea());
console.log(rectangle.calculateArea());

// const shape = new Shape("Shape"); // Type error

//  IMPLEMENTING INTERFACES
// The implements keyword checks whether a class satisfies an interface contract. A class can implement multiple interfaces.
interface Printable {
    print(): void;
}

interface Downloadable {
    download(): void;
}
class Document implements Printable, Downloadable {
    constructor(public title: string) {}
    print(): void {
        console.log(`Printing ${this.title}`);
    }

    download(): void {
        console.log(`Downloading ${this.title}`);
    }
}
const document = new Document("TypeScript Notes");

document.print();
document.download();

// implements checks the class structure.It does not inherit properties or method implementations from an interface.

/*
extends:
    - Inherits from another class.
    - Inherits available properties and methods.
    - A class can extend only one class.

implements:
    - Checks whether a class satisfies a contract.
    - Does not inherit implementations.
    - A class can implement multiple interfaces.
*/

// METHOD OVERRIDING-------
// The override keyword explicitly indicates that a subclass member overrides an inherited member.

// It helps detect incorrect method names and accidental overriding.
class Animal {
    speak(): void {
        console.log("Animal makes a sound");
    }
}
class Dog extends Animal {
    override speak(): void {
        console.log("Dog barks");
    }
}
const dog = new Dog();

dog.speak();

// Enable the following compiler option to require explicit override modifiers for overriding concrete inherited members:

    // "noImplicitOverride": true

// This option is not automatically enabled by strict.

/*
Abstract Class:
    - Can contain constructors.
    - Can contain implemented methods.
    - Can maintain instance state.
    - Supports access modifiers.
    - Exists in the generated JavaScript.

Interface:
    - Defines a structural contract.
    - Does not provide method implementations.
    - Does not initialize instance state.
    - Is removed during compilation.

Use abstract classes when related classes need
shared behavior or state.

Use interfaces when classes need to satisfy
a common structural contract.
*/
//  DEFINITE ASSIGNMENT ASSERTION
// The definite assignment assertion (!) tells TypeScript that a property will be initialized before it is used.

// It bypasses strict property initialization checks for that property.


class Configuration {
    apiUrl!: string;

    initialize(): void {
        this.apiUrl = "https://api.example.com";
    }
}

const config = new Configuration();

config.initialize();

export {};