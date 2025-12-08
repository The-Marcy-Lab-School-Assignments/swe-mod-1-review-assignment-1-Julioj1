/* 
Analyze the following code. Explain what happens when the function is called. Then, identify the bug and fix it.

<Your explanation goes here>

*/
const findAndRemove = (arr, target) => {
  const index = arr.indexOf(target);
  if (index !== -1) {
    arr.splice(index, 1);
  }
  return arr;
};
const items = ["apple", "banana", "orange"];
findAndRemove(items, "grape");
console.log(items); // This should print ["apple", "banana", "orange"]

//  arr.splice(index, 1) removes 1 element starting at index.
//  "grape" is not in the array, so indexOf returns -1.
//  arr.splice(-1, 1) removes the last element of the array, because.
//  a negative index in splice counts from the end.
//  arr.indexOf(target) returns the position of the target in the array.
//  If the target exists, it returns its index (0-based).
//  If the target does not exist, it returns -1.
//  For the solution first lets check if the index is valid, so it only removes if the element if it exists.