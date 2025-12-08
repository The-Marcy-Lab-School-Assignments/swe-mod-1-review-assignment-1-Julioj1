const createGreeting = (name) => {
  // Your code here
  return `Hello, ${name}`;
}

const addExcitement = (message) => {
  // Your code here
  return `${message}!!`;
}

const greetWithExcitement = (name) => {
  // Your code here - use the two functions above
  return createGreeting(addExcitement(name));
}

console.log(greetWithExcitement("Alex")); // Should print: "Hello, Alex!!"
