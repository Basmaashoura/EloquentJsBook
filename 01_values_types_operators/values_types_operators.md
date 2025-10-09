# JavaScript Values, Types, and Operators (Chapter 1)

In the computer, all data is stored as long sequences of bits (zeros and ones). In a JavaScript environment, chunks of bits representing pieces of information are called values, and every value has a type.

## A. Value Types

1. **Numbers**: These are numeric values, stored using a fixed 64 bits. Whole numbers smaller than about 9 quadrillion are guaranteed to be precise, but calculations with fractional numbers (written using a dot) are generally approximations. Scientific notation using `e` for the exponent is supported (e.g., `2.998e8`).
   - **Special Numbers**: Three special numbers exist: `Infinity`, `-Infinity`, and `NaN` (Not a Number). `NaN` is produced by nonsensical computations like `0 / 0`, and notably, it is the only value in JavaScript that is not equal to itself (`NaN == NaN` is `false`).

2. **Strings**: Used to represent text, written by enclosing content in single quotes (`'`), double quotes (`"`), or backticks (`` ` ``). Backslashes (`\`) are used to escape special characters, such as `\n` for a newline. Strings are modeled using the Unicode standard. Backtick-quoted strings, or template literals, can span lines and embed other values using `${}`.

3. **Boolean Values**: Represents two possibilities, `true` and `false`.

4. **Empty Values**: `null` and `undefined` denote the absence of a meaningful value and are mostly interchangeable, though the difference is an "accident of JavaScript's design".

## B. Operators

Operators combine and transform values.

1. **Arithmetic Operators**: Includes `+` (addition/concatenation), `-` (subtraction), `*` (multiplication), `/` (division), and `%` (remainder/modulo). Precedence rules dictate the order of operation (multiplication/division before addition/subtraction), which can be overridden by parentheses.

2. **String Operator**: The `+` operator is used for string concatenation (gluing strings together).

3. **Unary Operators**: Operators that act on one value, such as `typeof` (which produces a string naming the value's type) and the unary minus (`-`). The exclamation mark `!` is the unary logical not operator.

4. **Comparison Operators (Binary)**: Includes `>` (greater than), `<` (less than), `>=` (greater than or equal to), `<=` (less than or equal to), `==` (equal to), and `!=` (not equal to).

5. **Logical Operators (Binary)**:
   - `&&` (logical and): Result is true only if both values are true.
   - `||` (logical or): Result is true if either value is true.
   - `??` (nullish coalescing): Returns the right side only if the left side is null or undefined.
   - **Short-circuit Evaluation**: For `||` and `&&`, the part on the right is only evaluated if necessary, meaning `true || X` will ignore `X`. These operators can also return one of their original values, not necessarily a Boolean.

6. **Ternary Operator**: The conditional operator is `? :`, which uses the value to the left of the question mark to select one of the two following values.

## C. Type Coercion and Strict Comparison

JavaScript performs automatic type conversion (type coercion) when an operator is applied to values of the "wrong" type, using rules that can be confusing (e.g., `8 * null` yields `0`; `"5" + 1` yields `"51"`). When a value that doesn't map obviously to a number (like "five") is converted, it results in `NaN`.

To avoid unexpected results from automatic type conversion, especially during comparison, the book recommends using the three-character comparison operators:

- `===`: Tests whether a value is precisely equal to the other (no type conversions).
- `!==`: Tests whether a value is not precisely equal (no type conversions).