function sonBolish(num) {
    let left = Math.floor(num / 2);
    let right = Math.ceil(num / 2);
    return left, right;
}

console.log(sonBolish(4));
console.log(sonBolish(10))
console.log(sonBolish(16))