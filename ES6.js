//ES6 features

//1. let and const

//let age = 25
//age = 27   //Allow Re-assign
//let age = 29 //Not Allow Re-Declaration
//hoisting (reference error) ==> cannot use variable before declaration
//let is block level scope

const ename = "Mani" 
//ename = "Muthu"  //Not Allow Re-Assign
//const ename = "Ram" //Not Allow Re-Declaration
//hoisting (reference error) ==> cannot use variable before declaration
//const is block level scope

// {
//     let lname = "Ram"
// }
// console.log(lname)

//2. Arrow Function

//A shorter way of write function

add(5, 5)

function add(a, b)
{
    console.log(a+b)
}

//sum(5, 5)

let sum = (a, b)=>console.log(a+b)  //arrow function (anonymous function)

//short
//normal function we call before the function defination, but arrow function variable not able call before the function definaition
//normal function callback used in callback is difficult but arrow function is easy in callbacks

setTimeout(function greet(){
    console.log("Hello")
}, 3000)

setTimeout(()=>{
    console.log("Hello")
}, 3000)


//3. Template Literals

let fname = "Rani"
let age = 25
let city = "Trichy"

console.log("My Name is " + fname + " and my age is " + age + " and my native is " + city)
console.log("My Name is" , fname , "and my age is",  age , "and my native is " , city)

console.log(`My name is ${fname} and my age is ${age} and my native is ${city}`)

//4. Default Parameter

function greetings(name = "Guest")
{
    console.log(`Welcome ${name}`)
}


greetings() //Welcome Guest (When caller does not pass the value the default parameter provide default value)
greetings("Priya") //Welcome Priya

function login(username = "testuser@gmail.com", password = "Test@123")
{
    console.log(username)
    console.log(password)
}

login()
login("priya@gmail.com", "priya@123")

//5. Destructuring

//Extract values from arrays and objects into variables

//Array Destructuring

const colors = ["Red", "Blue", "Green"]

const [first, second] = colors

console.log(first)
console.log(second)

const student = {
    name: "Ram",
    sage: 22,
    id: 101
}

console.log(student.name)  //Ram

const { name, sage, id } = student

console.log(name)  //Ram

//6. Spread Operator (...) 

const a = [1, 2, 3]
const b = [...a, 4, 5]

console.log(b)

const user = { 
    name: "Raji",
    age: 25
}

const updateUser = {
    ...user,
    id: 101
}

//Copies or Expand array and object values 

//7. Rest Operator (it collects multiple values into single array)

const flowers = ["Jasmine", "Rose", "Lilly", "Lotus", "Sun flower"]

const [f1, f2, ...remainFlowers] = flowers

console.log(f1)  //Jasmine 
console.log(f2)  //Rose 
console.log(remainFlowers)  //["Lilly", "Lotus", "Sun flower"]

//Rest Parameter
function total(...numbers)
{
    console.log(numbers.reduce((sum, n)=>sum+n, 10))
}

total(10, 20, 30, 40)

//8. Classes 

//class is a blue print. class consists of properties (variable) and methods (function) that its obeject can have

//High Level ==> Class Interface, ENum  ==> Pascal Case
//next level ==> variables, methods, objects ==> Camel Case

class BankAccount
{
    constructor(accountHolder, balance)
    {
        this.accountHolder = accountHolder
        this.balance = balance
    }

    withdraw(amount)
    {
        this.balance -= amount
        console.log(this.balance)
    }
    deposit(amount)
    {
        this.balance += amount
        console.log(this.balance)

    }

}

let ba1 = new BankAccount("Bala", 5000)
ba1.withdraw(1000)
ba1.deposit(2000)


let ba2 = new BankAccount("Priya", 5000)

let ba3 = new BankAccount("Sofia", 5000)


//class -> Bank Account
//Properties -> account holder name, balance
//methods --> withdraw and deposit
//object --> individual bank account

//constructor --> it is special method, which is used to initialize the object, when the obeject create the constructor is called first
//this it refers the current object

//super --> child classes to access the parent class constructor and methods


//9. Modules  --> Share codes between files

//export --> makes the functions, variables, classes available to the other files 
//import --> brings exported functions, variables, classes into the current file

// * as test (object)

//10. Promise (It s used to Handle the Asynchronus process)

//It is JS object that represent the eventual  result (success or failed) of an asynchronous process

// Pending (Operation Still in Process)
// FullFilled (Operation Successed)
// Rejected (Operation Failed)

// Promise Handle by
    //then()
    //catch()

// 2017 - async - await (simpler way to handle promise)
//async ==> makes a function returns a Promise
//await ==> waits for the Promise is completed and then it continuing asynchronous process

//11. for..of (iterates through the values of an array)

let course = ["Java", "JS", "Python", "C#", "C", "C++", "Java"]

for(let language of course)
{
    console.log(language)
}

//12. Enhanced Object literals

// let students = {
//     name: "Bala",
//     id: 101,
//     age: 12
// }

// object ==> Destructuring

//variables ==> one object

const sname = "Bala"
const sid = 110
const stage = 12 

const students = { sname, sid, stage }

console.log(students)

