function ajratish(word) {
  let result = [];
  for (let i = 1; i <= word.length; i++) {
    result.push(word.slice(0, i));
  }
  return result;
}
console.log(ajratish("bee"));  
console.log(ajratish("happy")); 
console.log(ajratish("eagerly"));
