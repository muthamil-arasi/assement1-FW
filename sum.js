//sum of array

let arr = [2, 5, 8, 10];
let sum = 0;
for (let num of arr) {
    sum += num;
}
console.log("Output:", sum);



//odd and even

let array = [1, 2, 3, 4, 5, 6];
let odd = 0, even = 0;
for (let num of arr) {
    if (num % 2 === 0) {
        even++;
    } else {
        odd++;
    }

}
console.log("Odd:", odd, ", Even:", even);   


//capital

let str = "hello world java program";
let words = str.split(" ");
let result = "";
for (let word of words) {
    result += word.charAt(0).toUpperCase() + word.slice(1) + " ";
}
console.log("Output:", result.trim());