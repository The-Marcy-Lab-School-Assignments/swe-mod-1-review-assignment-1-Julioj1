# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Using the code block below, explain what it means for a function call to be an "expression that resolves/evaluates to a value."

```js
const double = (num) => {
  return num * 2;
};

const result = double(5);
```

In your response, make sure to cover the following details:

1. Explain what an "expression" is.
2. Explain how it is determined what value a function call will resolve/evaluate to.
3. Explain why function calls sometimes resolve/evaluate to `undefined`.

### Response 1

#### What is an expression?

In JavaScript, an expression is any piece of code that produces a value. For example: `double(5)` evaluates to whatever the function returns.

Expressions can be used inside other expressions. For example:

```js
const result = double(5) + 10; //double(5) is evaluated first, then 10 is added.
```

When we say a function call is an expression, it means the function **produces a value when executed**, and that value can be used wherever a value is expected.

#### How is it determined what value a function call will evaluate to?

When you call a function like `double(5)`, JavaScript:

- **Executes the function body** with the given arguments `(num = 5)`.

- **Evaluates the** `return` **statement.**

  - `return` num _ 2; 5 _ 2 = 10.

* The function call **resolves/evaluates to that returned value** (`10`), which can be assigned to a variable, passed to another function, or used in any expression.

```js
const result = double(5); // double(5) evaluates to 10.
console.log(result); // 10.
```

#### Why function calls sometimes evaluate to undefined

If a function does not explicitly return a value, it implicitly returns `undefined`.

```js
const greet = (name) => {
  console.log(`Hello, ${name}`);
};

const result = greet("Alice"); // prints "Hello, Alice"
console.log(result); // undefined
```

Even though `greet` performs an action `(console.log)`, it **does not have a** `return` **statement**, so the function call itself evaluates to **undefined**.

---

## Prompt 2

Analyze the following code. Then, fill in the template below with the callstack and the values of all variables at the moment when the `getFirstLetter()` function has just been called _for the first time_ but has NOT yet returned.

```js
const buildProfile = (firstName, lastName, age) => {
  const fullName = createFullName(firstName, lastName);
  const initials = extractInitials(firstName, lastName);
  const bio = `${fullName} (${initials}) - Age: ${age}`;
  return bio;
};

const createFullName = (first, last) => {
  const fullName = first + " " + last;
  return fullName;
};

const extractInitials = (first, last) => {
  const firstInitial = getFirstLetter(first); // <--- we're in this function call
  const lastInitial = getFirstLetter(last);
  return firstInitial + lastInitial;
};

const getFirstLetter = (name) => {
  // ***draw the callstack at this moment before the return***
  return name[0].toUpperCase();
};

const userProfile = buildProfile("reuben", "ogbonna", 24);
console.log(userProfile); // reuben ogbonna (RO) - Age: 24
```

**Your response should include:**

1. A diagram of the callstack showing all functions currently executing (most recent calls at the top)
2. All variables in each scope with their current values
   - Use `waiting` for variables waiting to receive a value from a function call
   - Use `undefined` for variables not yet assigned a value

### Response 2

```
Callstack: (recent calls at the top)
---------------------------
[getFirstLetter(name)]
[extractInitials(first, last)]
[buildProfile(firstName, lastName, age)]
[(global)]


Variables by Scope:
---------------------------
Global Scope:
- buildProfile = function
- createFullName = function
- extractInitials = function
- getFirstLetter = function
- userProfile = waiting (buildProfile hasn’t returned yet)

buildProfile() scope: We are inside this line: const initials = extractInitials(firstName, lastName);
- firstName = "reuben"
- lastName = "ogbonna"
- age = 24
- fullName = "reuben ogbonna" (already returned from createFullName)
- initials = waiting (extractInitials hasn't returned yet)
- bio = undefined (not reached yet)

createFullName() scope: This function has already finished and is no longer on the stack at this moment,
but you still list variables for completeness.
- first = "reuben"
- last = "ogbonna"
- fullName = "reuben ogbonna"

extractInitials() scope: Currently paused on the first call to getFirstLetter.
- first = "reuben"
- last = "ogbonna"
- firstInitial = waiting (waiting for getFirstLetter to return)
- lastInitial = undefined (hasn't been reached yet)

getFirstLetter() scope: This is the active function call.
- name = "reuben"
```

---

## Prompt 3

These two code snippets look similar but behave differently. Explain what each one prints and WHY they produce different results. Use the proper scope terminology in your explanation. Feel free to run these code blocks.

Example A:

```js
let count = 0;

const incrementA = () => {
  count = count + 1;
};

incrementA();
console.log(count);
```

It prints: `1`. Why? Because:

- The variable `count` is declared in the **global scope**.
- Inside `incrementA()`, we do **not** declare a new `count`.
- So `incrementA()` directly accesses and updates the global variable.
- The line `count = count + 1` changes the global `count` from `0 to 1`.

Example B

```js
let count = 0;

const incrementB = () => {
  let count = 0;
  count = count + 1;
};

incrementB();
console.log(count);
```

It prints: `0`. Why? Because:

- There is still a global `count` initialized to `0`.
- But inside `incrementB()`, we declare a **new local variable**: `let count = 0;`.
- This **shadows** the global `count`.
- When we do `count = count + 1`, we are updating the **local count**,
  **not** the global one.
- When the function ends, the local `count` disappears from memory.
- The global `count` was never changed, so it remains `0`.

---

## Prompt 4

You need to remove a student's name from an array of enrolled students. Your coworker suggests two approaches:

```js
// Approach A:
const index = students.indexOf(nameToRemove);
students.splice(index, 1);

// Approach B:
const newStudents = [];
for (let i = 0; i < students.length; i++) {
  if (students[i] !== nameToRemove) {
    newStudents.push(students[i]);
  }
}
```

Which approach would you choose and why? In your answer, identify at least one potential bug and explain the tradeoff between these approaches.

### Response 4

I would generally choose **Approach B**, because it is **safer**, avoids a common bug, and does **not mutate the original array**.

**Approach A:**

If the student is **not** found, `indexOf()` returns `-1`.

So `.splice(-1, 1)` removes the **last student in the array**, which is not the one you intended to remove.

This is a major issue in real applications.

You’d need an extra safety check:

```js
if (index !== -1) {
  students.splice(index, 1);
}
```

**Pros:**

- More **concise** and **direct**.

- **Fast** for removing a single known element.

- Good when mutation is acceptable.

**Cons:**

- **Mutates** the original array.

- Dangerous if `index` is `-1`.

- Makes **debugging** harder because state **changes unexpectedly**.

**Approach B:**

**Pros:**

Does **not mutate** the original array.

- **No risk** of accidentally removing the wrong student.

- **Clearer logic**: "keep everything except the one name".

- **Easier** to reason about.

**Cons:**

- Slightly **more** code.

- Creates a **new array** (uses more memory, but usually not significant)

### Conclusion

I would choose Approach B because:

1. It **avoids the biggest bug**: accidentally removing the wrong student when `.indexOf` returns `-1`.

2. It **avoids mutating** shared state.

3. It’s easier to reason about and **safer** for **real-world** code.

Approach A can work, but only if you carefully add error handling and you're okay with mutating the original array.

---

## Prompt 5

Label the basic array methods below with a 1-sentence description of what they do. Indicate with `(mutating)` or `(non-mutating)` whether or not the method directly mutates the array

### Response 5

- `push(value)` - Adds a value to the **end** of the array and returns the new length (**mutating**).
- `pop()` - Removes and returns the **last** element of the array (**mutating**).
- `shift()` - Removes and returns the **first** element of the array (**mutating**).
- `unshift(value)` - Adds a value to the **beginning** of the array and returns the new length (**mutating**).
- `splice(index, deleteCount)` - Removes, replaces, or inserts elements starting at a given index (**mutating**).
- `slice(start, end)` - Returns a **new array** containing elements from start to end (non-inclusive) without modifying the original (**non-mutating**).
