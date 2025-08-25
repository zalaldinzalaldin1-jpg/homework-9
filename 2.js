function kubChikarish(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += Math.pow(arr[i], 3); 
  }
  return sum;
}

console.log(kubChikarish([1, 5, 9])); 
console.log(kubChikarish([3, 4, 5]));
console.log(kubChikarish([2]));       

