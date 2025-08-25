function task10(arr) {
  return arr.filter(value => value === true).length;
}

console.log(task10([true, false, false, true, false])); 
console.log(task10([false, false, false, false]));  
console.log(task10([]));                                
