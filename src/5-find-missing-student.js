const findMissingStudent = (yesterday, today) => {
  // Your code here
  for(let i = 0; i < yesterday.length; i++){
    if(!today.includes(yesterday[i])){
      return `${yesterday[i]}`;
    }
  }
  return '';
}
console.log(findMissingStudent(
  ["Maya", "Reuben", "Sarah", "James"],
  ["Maya", "Sarah", "James"]
));
// "Reuben"