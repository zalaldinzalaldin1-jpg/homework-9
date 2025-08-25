function minMax(arr) {
  let kichik = Math.min(...arr);
  let katta = Math.max(...arr);
  return [kichik, katta];
}

console.log(minMax([1, 2, 3, 4, 5]));       
console.log(minMax([2334454, 5]));         
