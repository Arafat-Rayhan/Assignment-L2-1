Type Narrowing is an important feature of TypeScript that helps developers work safely with union types. It allows TypeScript to understand the specific type of a variable within a conditional block.

There are three common ways to perform type narrowing:

1. typeof Operator

The "typeof" operator checks the primitive type of a value.

function printValue(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  return value * 2;
}

Here, TypeScript understands that "value" is a string inside the "if" block and a number outside it.

2. instanceof Operator

The "instanceof" operator checks whether an object belongs to a particular class.

class User {
  name = "Alex";
}

function getInfo(value: User | Date) {
  if (value instanceof User) {
    return value.name;
  }
  return value.getFullYear();
}

3. in Operator

The "in" operator checks whether an object contains a specific property.

type Admin = { permissions: string[] };
type Customer = { email: string };

function getUserInfo(user: Admin | Customer) {
  if ("permissions" in user) {
    return user.permissions;
  }
  return user.email;
}

Conclusion

Type Narrowing makes TypeScript code safer and easier to understand. Using "typeof", "instanceof", and "in" helps developers identify the actual type of a value and avoid type-related errors.