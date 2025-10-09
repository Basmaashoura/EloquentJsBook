// JavaScript Values, Types, and Operators - Examples

// ========================================
// Equality Comparisons (null and undefined)
// ========================================
console.log(null == null);        // true
console.log(undefined == null);   // true (special case in loose equality)
console.log(undefined == undefined); // true

console.log("========================================");

// ========================================
// Logical OR (||) Operator Examples
// ========================================
console.log("" || "Agnes");       // "Agnes" (empty string is falsy, returns right side)
console.log("user" || "Agnes");   // "user" (first truthy value is returned)
console.log("Agnes" || "");       // "Agnes" (first truthy value, no need to evaluate right side)

console.log("========================================");

// ========================================
// Logical AND (&&) Operator Examples  
// ========================================
console.log("" && "Agnes");       // "" (empty string is falsy, returns left side)
console.log("user" && "");        // "" (user is truthy, so evaluates and returns right side)
console.log("Agnes" && "");       // "" (Agnes is truthy, so evaluates and returns right side)

console.log("========================================");

// ========================================
// Type Coercion Example
// ========================================
console.log(false == "");         // true (both are falsy in loose equality comparison)