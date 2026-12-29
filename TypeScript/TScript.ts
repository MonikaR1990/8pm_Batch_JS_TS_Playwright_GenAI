//Typescript = Javascript + Typesafety
//Playwright supports both typescript and javascript
//but it is very useful for industry projects (TS)
//TypeScript helps identify certain mistakses during program compling, before we run the program



let a = 10;

a = "Hello"

console.log(a)

let b;

/*
Write TypeScript
    |
Type Checking
    |
During the execution TS file transform on JS
    |
    JS Execution
*/

//Variable Declarion

let ename: String = "Monika"
let age: number = 35
let isPresent: boolean = true
const eid: number = 101 

//TypeScript types (data types)

//string
//number
//boolean
//bigInt
//symbol
//null
//undefined

let population: bigint = 676786786877n;

//array
//object
//any
//unkonwn
//void

//array
//object
//any
//unkonwn
//void

//tuple
//union
//never

//class
//interface
//Type alias type

let fruits: string[] = ["Apple", "Mango", "Orange"]

//fruits.push(1)

let numbers: number[] = [10, 20, 30, 40]

for(let n of numbers)
{
    console.log(n)
}

let user: {
    name: string
    age: number
    id: number
} = {
    name: "Mani",
    age: 23,
    id: 101   
}

let data: any = "Bala"

data = 10

data = true

data = [10, 20, 30, 40]

console.log(data)

// let value: unknown

// value = 100

// value = "Bala"

// value = true

// let data1: any = 1122

// let value: any = 10;

// value = "Hello";
// value = true;

// console.log(value.toUpperCase())

let value: unknown = 10;

value = "Hello";

//console.log(value.toUpperCase())

if(typeof value === "string")
{
    console.log(value.toUpperCase())
}

//unknown                                             //any
//accepts any value                                   //accepts any value
//Must check the type before using the method       //Can use methods wihout checking the type
//More type-safe                                      //Less type-safe

//void means a function doesn't return any useful value

//let x: number

function add(a: number, b: number): void
{
    console.log(a+b) //Action
}

add(7, 7)

function sum(a: number, b: number): number
{
   return a+b //Action
}

console.log(sum(6, 6))

let result = sum(6, 6)
console.log(result)


//tuple (used to store multiple vlues in a singe array, where each position has a specified data type

let workStatus: [string, number, boolean] = ['Monika', 100, true]

workStatus.push("Ram")
workStatus.push(true)
workStatus.push(103)

workStatus.push("Ramu")
workStatus.push("Ravi")
workStatus.push(104)

console.log(workStatus)

//Union Type

let value1: string | number

value1 = "Mani"

value1 = 101

function sayHello(): void
{
   console.log("Hello")
}

//never ==> used mainly in function

// function stopProgram(): never
// {
//     throw new Error("Program Stopped")
// }

// function add(a: number, b:number)
// {

// }


sayHello()
//stopProgram()

class Student
{
    name: string     //Instance Variable
    id: number
    age: number
    constructor(name: string, id: number, age: number)  //local variable
    {
        this.name = name;
        this.id = id;
        this.age = age;
    }
    display()
    {
        console.log(this.name)
        console.log(this.age)
        console.log(this.id)
    }   
}

let lname: string = "Bala"

let s1 = new Student("Mani", 101, 23)
s1.display()


let s2: Student = {
    name: "Ravi",
    id: 102,
    age: 26,
    
    display: function()
    {
        console.log(this.name)
        console.log(this.age)
        console.log(this.id)
    }
}

s2.display()

class Teacher extends Student
{
    subject: string
    constructor(name: string, id: number, age: number)
    {
        super(name, id, age)
        this.subject = "Maths"
    }
    dispalyTeacherDetails()
    {
        super.display()
        console.log(this.subject)
    }

    display(): void {
        super.display()
        console.log(this.subject)
    }

}

abstract class Animal
{
    abstract sound(): void  //abstract method  //unimplemented method

    eat()
    {
        console.log("Eating")
    }
}

class Cat extends Animal
{
    sound(): void {
        console.log("Meow")
    }
}


interface Animals
{
    sound(): void
    eat(): void
}


class Dog implements Animals
{
    sound(): void {
        console.log("Barking")
    }
    eat(): void {
        console.log("Eating")
    }
}

interface Person
{
    name: string
    id: number
    age: number
    city: string
    state?: string  //optional property

    displayPerson(): void

    skills: string[]
}

let p1: Person = {
    name: "Anitha",
    id: 1101,
    age: 22,
    city: "Trichy",

    displayPerson() {
        console.log(this.name)
        console.log(this.id)
        console.log(this.age)
        console.log(this.city)
    },

    skills: ["Java", "c", "c++"]

}


type Employee = {
    name: string
    id: number
    age: number
    city: string
    state?: string  //optional property
}

let e1: Employee = {
    name: "Anitha",
    id: 1101,
    age: 22,
    city: "Trichy"
}


type eid = number | string;

let employeeId: eid = 101;