function chatOnline(users) {
  const n = users.length;
  
  if (n === 0) {
    return "no one online";
  } else if (n === 1) {
    return `${users[0]} online`;
  } else if (n === 2) {
    return `${users[0]} and ${users[1]} online`;
  } else {
    return `${users[0]}, ${users[1]} and ${n - 2} more online`;
  }
}
console.log(chatOnline([])); 
console.log(chatOnline(["paRIE_to"])); 
console.log(chatOnline(["s234f", "mailbox2"])); 
console.log(chatOnline(["pap_ier44", "townieBOY", "panda321", "motor_bike5", "sandwichmaker833", "violinist91"])); 
