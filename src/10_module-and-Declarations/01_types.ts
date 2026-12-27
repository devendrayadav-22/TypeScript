/*
TypeScript allows interfaces and type aliases
to be exported and reused across multiple files.

Types are removed during compilation and do
not exist in the generated JavaScript.
*/


// Exporting an interface

export interface User {
    id: number;
    name: string;
    email: string;
}


// Exporting a type alias

export type Role = "admin" | "developer" | "user";


// Exporting a generic interface

export interface ApiResponse<T> {
    success: boolean;
    data: T;
}


// Exporting a runtime value

export const API_URL = "https://api.example.com";


// Exporting a function

export function getUsername(user: User): string {
    return user.name;
}


/*
User, Role, and ApiResponse exist only in
the TypeScript type system.

API_URL and getUsername exist at runtime
in the generated JavaScript.
*/
