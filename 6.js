function task6(arr) {
  const vowels = 'aeiou';
  return arr.map(word => {
    return word
      .split('')
      .filter(char => vowels.includes(char))
      .join('');
  });
}
console.log(task6(["Assalomu alaykum", "salom", "Najot ta'lim"])); 
console.log(task6(["Toshkent"])); 

