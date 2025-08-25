function number(numbers) {
  let str = numbers.join('');
  let formatted = `(${str.slice(0,3)}) ${str.slice(3,6)}-${str.slice(6)}`;
  return formatted;
}
console.log(number([1, 2, 3, 4, 5, 6, 7, 8, 9, 0]));
console.log(number([5, 1, 9, 5, 5, 5, 4, 4, 6, 8]));
console.log(number([3, 4, 5, 5, 0, 1, 2, 5, 2, 7])); 
