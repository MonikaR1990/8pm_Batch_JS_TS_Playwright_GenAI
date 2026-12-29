// //Playwright supports both typescript and javascript
// //but it is very useful for industry projects
// //TypeScript helps identify certain mistakses during program compling, before we run the program
// //Type Safety, Maintainablity, Interface and type, POM

// //TypeScript = JavaScript + Type Safety

// let userid = "Bala"

// //userid = 10

// console.log(userid)

// //Write TypeScript
// //        |
// //Tyep checking 
// //        |
// // During Execution TS file transform on js
// //        |
// //     JS Execution

// //Variables

// // let and const

// let ename: string = "Bala"
// let age: number = 10
// let isActive: boolean = true

// // Data types (types)

// //string
// //number
// //boolean
// //bigInt
// //symbol
// //null
// //undefined

// //array
// //object
// //any
// //unkonwn
// //void

// //tuple
// //union
// //never

// //class
// //interface
// //Type alias type

// let x = 1;
// x = "one"



// //Array
// let fruits: string[] = ["Apple", "Orange", "Mango"]
// let numbers: number[] = [10, 20, 30, 40, 50, "number"]


// //object

// let user: {
//     name: string
//     id: number
//     age: number
//     city: "Trichy"
// } = {
//    name: "Bala",
//    id: 101,
//    age: 21,
//    city: "Trichy"
// }

// let data: any = "Bala"

// data = 100

// data = true

// data =  [10, 20, 30, 40, 50]

// data = {
//    name: "Bala",
//    id: 101,
//    age: 21,
//    city: "Trichy"
// }

// data = null

// data = undefined

// //let user: string = "Bala"

// let value: unknown

// value = 100

// value = "Hundred"

// console.log(value)

// let data1: any = "hello"

// console.log(data1.toUpperCase())  //HELLO 

// let data2: unknown = "hello"

// console.log(data2.toUpperCase())

// //unknown                                             //any
// //accepts any value                                   //accepts any value
// //  Must check the type before using the method       //Can use methods wihout checking the type
// //More type-safe                                      //Less type-safe

// //void means a function doesn't return any useful value

// let a: number

// function add(a: number, b: number): void
// {
//    console.log(a+b)
// }

// add(5, 5)

// function greet(name: string): void
// {
//    console.log("Hello " + name)
// }

// function sum(a: number, b:number): number
// {
//    return a+b
// }

// console.log(sum(6, 8))

// function checkAttandence(isPresent: boolean): boolean
// {
//    return isPresent
// }

// checkAttandence(true)

// function greetings(message: string): string
// {
//    return message
// }

// greetings("WELCOME")

// //tuple (used to store multiple vlues in a singlr array, where each position has a specified data type)

// let employee: [string, number, boolean] = ["Mala", 101, true]

// employee.push("Mani") 
// employee.push(102)
// employee.push(103)

// console.log(employee)

// //Union Type ==> to allows a varible to store values of more than one specified data type

// let value1: string | number | null

// value1 = "Mani"
// value1 = 102
// value1 = null

// //never ==> used mainly in functon

// function sayHello(): void
// {
//    console.log("Hello")
// }

// // function stopProgram(): never
// // {
// //    throw new Error("Program Stopped")
// // }

// sayHello()
// //stopProgram()

// class Employee 
// {
//    name: string     
//    id: number                      //Instance variable    //Here Only declare the variables      
//    constructor(name: string, id: number)  //Local Variable
//    {
//       this.name = name
//       this.id = id
//    }
//    display(): void
//    {
//       console.log(this.name)
//       console.log(this.id)
//    }
//    showName(): string
//    {
//       return this.name
//    }
//    showId(): number
//    {
//       return this.id
//    }

// }

// let e1 = new Employee("Bala", 101)
// e1.display()
// console.log(e1.showName())
// let empId = e1.showId()
// console.log(empId)



// // let e2: Employee


// //Inheritance 
// //Polymorphism 
// //Abstraction ==> Hiding the implementation details and showing only the neccessary features to the user
// //Encapsulation ()

// //Type
// //enum

// //Abstracion
// //1. abstract class
// //2. interface

// abstract class Animal
// {
//    abstract sound(): void //unimplemented method    //abstract method
//    abstract eat(): void

//    sleep()
//    {
//       console.log("Sleeping")   //implemented method //normal method
//    }
   
// }

// class Dog extends Animal
// {
//      sound(): void {
//         console.log("Braking")
//      }
//      eat(): void {
//         console.log("Eating")
//      }
// }

// class cat extends Animal
// {
//      sound(): void {
//         console.log("Braking")
//      }
//      eat(): void {
//         console.log("Eating")
//      }
// }

// let obj;

// obj = new Dog()
// obj.sleep()
// obj.sound()
// obj.eat()


// //Interface

// interface Animals
// {
//    sound(): void  //abstract method //unimplemented method
//    eat(): void

// //Normal method not allowed in Interface 
// }

// class Dogs implements Animals
// {
//    sound(): void {
//       console.log("Barking")
//    }
//    eat(): void {
//       console.log("Eating")
//    }
// }

// class Cats implements Animals
// {
//    sound(): void {
//       console.log("Barking")
//    }
//    eat(): void {
//       console.log("Eating")
//    }
// }

// // let obj1 = new Animals()

// interface Students
// {
//    name: string, 
//    id: number,
//    age: number,
//    city?: string  //?  optional property

//    display(): void
// }

// let st1: Students = {
//    name:"Rani",
//    id: 101,
//    age: 22,
//    city: "Trichy",

//    display(): void
//    {
//       console.log(this.name)
//       console.log(this.id)
//       console.log(this.age)
//    }
// }

// let st2: Students = {
//    name: "Mani",
//    id: 101,
//    age: 22,

//    display(): void
//    {
//       console.log(this.name)
//       console.log(this.id)
//       console.log(this.age)
//    }
// }

// //Access Specifiers
// //1. public - Accessible from anywhere
// //2. private - Accessible only within the class
// //3. protected - Accessible within the class and its subclasses

// class Staffs
// {
//     protected name: string               //Declare the instance variable
//     protected id: number
//     readonly age: number
//    constructor(name: string, id: number, age: number) //Local Variable
//    {
//       this.name = name
//       this.id = id
//       this.age = age
//    }
//    protected display(): void
//    {
//       console.log(this.name)
//       console.log(this.id)
//       this.age = 20
//    }
// }

// let staff1 = new Staffs("Bala", 101)

// staff1.display()

// staff1.name = "Mani"
// staff1.id = 102

// staff1.display()
// staff1.display()



// class HeadStaff extends Staffs
// {
//    showDetails()
//    {
//       console.log(this.name)
//       console.log(this.id)
//      ` this.display()`
//    }
// }

// //Varibles & Methods
// /*                 Same Class           Sub Class      OutSide Class
//    private           yes                  no                  no
//    protected         yes                  yes                 no
//    public            yes                  yes                 yes

// */

// //Type



// let username1: string = "Bala"  //type string

// let s5: Students  

// //type "keyword" used to create custom type

// type Employees = {
//    name: string
//    age: number
//    department: string
// }

// let emp1: Employees = {
//    name: "Bala",
//    age: 25,
//    department: "IT"
// }

// //type = keyword
// //Employees = custom type
// //name, age, department = Properties

// interface EmployeeData  {
//    name: string
//    age: number
//    department: string
// }

// //no assigning

// type status = "Pass"  | "Fail"    //custom type status

// let result: status = "Fail"

// type Grade = "A" | "B" | "C" | "D" | "E" | "Fail"

// let rankCard: Grade = "A"


// interface A
// {
//    showA(): void

// }

// interface B extends A    
// {
//    //showA(): void

//    showB(): void
// }

// interface C extends B
// {
//    //showA(): void
//    //showB(): void
//    showC(): void
// }

// class All implements C
// {
//    showA(): void {
      
//    }
//    showB(): void {
      
//    }
//    showC(): void {
      
//    }
// }


// type Person = {
//    name: string
// }

// type Teachers = Person & {
//    subject: string
// }

// let teacher1: Teachers = {
//    name: "Bala",
//    subject: "Maths"
// }
