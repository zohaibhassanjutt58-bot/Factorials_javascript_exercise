console.log("Welcome to factorial calculator")
alert("Welcome to factorial calculator")
let a = Number(prompt("Enter any number (2-21) to calculate factorial : "))
console.log(a)
let arr= [];
for (let i = 0, j=1; i < a, j<=a; i++,j++) {
    arr[i] = j;
    }
const fact = (a,b)=>{
    return a*b;
}
let b = arr.reduce(fact)
console.log(`Factorial of ${ a } is =`, arr.reduce(fact))
alert(`Factorial of ${a} is =  ${b}`)