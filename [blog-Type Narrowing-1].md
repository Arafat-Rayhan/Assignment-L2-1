What is Type Narrowing in TypeScript? Practical Examples Using typeof, instanceof, and the in Operator

Introduction

TypeScript is a strongly typed programming language that helps developers write safer and more predictable JavaScript code. One of its most useful features is Type Narrowing.

Type Narrowing is the process of reducing a variable's possible types within a particular block of code based on a condition or type check.

For example, a variable might have a union type of "string | number". TypeScript does not initially know whether the variable contains a string or a number. However, after checking its type using "typeof", TypeScript can identify the actual type and allow us to use the appropriate operations.

Type Narrowing helps prevent runtime errors and improves code reliability.

1. Type Narrowing Using typeof

The "typeof" operator is used to check the primitive type of a variable at runtime.

It is particularly useful when working with union types such as "string | number | boolean".

Example:

function processValue(value: string | number): string {
    if (typeof value === "string") {
        return value.toUpperCase();
    }

    return value.toFixed(2);
}

console.log(processValue("typescript")); // TYPESCRIPT
console.log(processValue(25.567));       // 25.57

Explanation:

- If "value" is a string, TypeScript narrows its type to "string", allowing us to use "toUpperCase()".
- Otherwise, TypeScript knows that the value must be a number, so we can use "toFixed()".

This prevents us from accidentally calling string methods on numbers or number methods on strings.

2. Type Narrowing Using instanceof

The "instanceof" operator checks whether an object was created from a particular class or constructor.

It is useful when working with classes, inheritance, and object-oriented programming.

Example:

class Employee {
    constructor(public name: string) {}

    work() {
        return `${this.name} is working`;
    }
}

class Manager extends Employee {
    manageTeam() {
        return `${this.name} is managing a team`;
    }
}

function getEmployeeInfo(employee: Employee) {
    if (employee instanceof Manager) {
        return employee.manageTeam();
    }

    return employee.work();
}

const manager = new Manager("Alice");
const employee = new Employee("Bob");

console.log(getEmployeeInfo(manager));
// Alice is managing a team

console.log(getEmployeeInfo(employee));
// Bob is working

Explanation:

- "instanceof Manager" checks whether the object is an instance of the "Manager" class.
- If the condition is true, TypeScript narrows the type to "Manager".
- Therefore, we can safely access the "manageTeam()" method.

This is especially useful when different classes share a common parent class but have their own specific methods.

3. Type Narrowing Using the in Operator

The "in" operator checks whether a particular property exists inside an object.

It is useful when working with union types containing different object structures.

Example:

type Admin = {
    name: string;
    permissions: string[];
};

type Customer = {
    name: string;
    purchaseHistory: number;
};

function getUserInfo(user: Admin | Customer): string {
    if ("permissions" in user) {
        return `Admin: ${user.permissions.join(", ")}`;
    }

    return `Customer: ${user.purchaseHistory} purchases`;
}

const admin: Admin = {
    name: "Rakib",
    permissions: ["Create", "Delete"]
};

const customer: Customer = {
    name: "Sadia",
    purchaseHistory: 12
};

console.log(getUserInfo(admin));
// Admin: Create, Delete

console.log(getUserInfo(customer));
// Customer: 12 purchases

Explanation:

- ""permissions" in user" checks whether the object contains the "permissions" property.
- If the property exists, TypeScript identifies the object as the "Admin" type in this example.
- Otherwise, the object is treated as a "Customer".

This technique is particularly helpful when handling API responses or objects with different property structures.

4. Why Is Type Narrowing Important?
Type Narrowing provides several benefits:
Improved Type Safety: It helps prevent operations on incompatible types.
Fewer Runtime Errors: It reduces mistakes caused by assuming an incorrect data type.
Better Developer Experience: TypeScript provides more accurate autocomplete and code suggestions after narrowing.
Safer Union Type Handling: It allows developers to handle different possible types in a controlled way.
Readable Code: Explicit conditions make the program's logic easier to understand.
Conclusion
Type Narrowing is an essential TypeScript feature that allows developers to work safely with variables that may have multiple possible types.
The typeof operator is useful for checking primitive types, instanceof is useful for checking class instances, and the in operator helps identify object structures based on their properties.
By using these techniques, developers can write more reliable, maintainable, and type-safe applications.