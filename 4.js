function toqSon(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 !== 0) {
      return arr[i]; 
    }
  }
  return null; 
}

console.log(toqSon([4, 12, 42, 9, 12, 3]));
console.log(toqSon([123, 42, 93, 21, 11])); 
console.log(toqSon([2, 4, 6, 8]));       
