// function addnumbers(num1, num2){
//     return (add= num1 +num2);
    
//     console.log(add);
// }
// addnumbers(5,10);

// function greetUser(name){
//     function getGreetingMessage(){
//         return "Hello," +name +"!";
//         console.log(getGreetingMessage())
//     }
//     greetUser("Alice");
// }

// const car ={
//     make: "Toyota",
//     model:"camry",
//     year: 2020,
//     drive(){
//         console.log("The car is moving")
//     }
// }
// car.drive();

// const person = {
//     firstName: "John",
//     lastName: "Doe",
//     school: "ABC High School",
// };
// person.address = "123 Main St";
// person.email = "John.doe@example.com";
// person.phone = 12340987654;
// console.log(person);

// console.log(person.firstName);
// console.log(person.school);

// const pupil = new Object({
//     name: "Liam",
//     age : "22",
//     major: "Mathematics",
// });
// console.log(pupil);


// hello();
// function hello(){
//     console.log("Hello, world!");
// }

// console.log(myvar);
// var myvar = 10;
// console.log(myvar);

// let letvar = 20;
// console.log(letvar);

// date = new Date();
// console.log(date);
// let myDate =  new Date ("2023-12-25");
// console.log("my Date: " + myDate);
// console.log(myDate. getFullYear());
// console.log(myDate. getMonth());
// console.log(myDate. getDate());
// console.log(myDate. getDay());
// console.log(myDate. getHours());
// console.log(myDate. getMinutes());
// console.log(myDate. getSeconds());

// const date1 = new Date(2026, 1, 14, 10, 33);
// console.log(date1);

// function add2Numbers(a,b) {
//     c = a + b;
//     console.log(c);
//     return c;
// }
// d= add2Numbers ('boy', 20);
// console.log(typeof d);

// function multiply(num1, num2) {
//     return num1 * num2;
// }

// let result = multiply(5, 4);
// console.log(result); 

// function division(num1, num2){
//     return num1 / num2
// }
// let result = division(20, 5);
// console.log(result)

// function multiply(a, b){
//     c = a * b;
//     console.log(c);
//     return c;
// }
// console.log("multiply (5,'4')");
// multiply(5, "4");
// console.log(" ");

//  console.log("multiply (5, 4);");
//  multiply(5, 4);
//  console.log(" ");

//  console.log("multiply ('5', '4');");
//  multiply("5","4");
//  console.log(" ")

//  console.log("multiply ('five', 'four');");
//  multiply("five", "four");
//  console.log(" ");

//  hello1();
//  //Function Expression    
//  hello1 = function () {
//     console.log("'Hello1");
//  };

//  function Person(first, last, age, eye){
//     this.firtname =  first;
//     this.lastname = last;
//     this.age = age;
//     this.eyecolour =  eye;

//  }

//  Dad = new Person("John", "Doe", 50, "blue");
//  Mom = new Person("Jane", "Doe", 48, "green");
//  Child = new Person("Junior", "Doe", 20, "brown");

//  console.log(Dad. firstname);
//  console.log(Mom);
//  console.log(Child); 

// date =  new Date();
// console.log(date);
// let today = new Date("2024-11-30");
// console.log(today);
// console.log(today .getDate());
// console.log(today.getFullYear());
// today.setFullYear(2026);
// console.log(today.getFullYear());

// const names = ["Ayo", "Abba", "Happ", 5000];

// console.log(names);
// console.log(names[0]);

// for(i = 0; i <names.length; i++) {
// console.log(names[i]);
// }

// names.forEach((jjh) => {
//    console.log(jjh); //jjh is just a variable    
// })

// names.push("Anna");
// console.log(names);       
// console.log(typeof names);
// console.log(typeof myObj);

// const books =[];
// books[0]="CIT101";
// books[1]="CIT102";
// books[2]="GST101";
// books[5]="GAS";

// console.log(books);

// books[0] ="1111";
// console.log(books);

// console.log(books.length);

// // friends["Titi","Bola", "Somi", "Ayo"]
// // friends.pop();
// // friends.pop()

// const numbers = [9,7,8,5,6,3,4,1,2];
// const names = ["Anna", "aurora", "lovely"];
// console.log(numbers.sort());
// console.log(numbers.reverse());
// console.log(names.sort());
// console.log(names.reverse());
// const numbersSort =  numbers.toSorted();
// console.log(numbersSort);

// const numbersReversed = numbers.toReversed();
// console.log(numbersReversed);

// var tasks = [];

// function addTask(taskName) {
//     let task = {
//         name: taskName
//     };

//     tasks.push(task);
//     console.log("Task added", taskName);
// }

// addTask("Prayer");
// addTask("Prepare for class");


// function displayTask (){
//     if(tasks.length === 0) {
//         console.log("No task available");
//         return;
//     }

//     console.log("Your Tasks");
//     tasks.forEach((task, index) => {
//     console.log(index + " - " + task.name);
//     })

// }

// let studentName = "John Doe";
// let scores = [60, 80, 90];

// let totalscore = 0;

// scores.forEach((score) => {
//     totalscore += score;

// });
// console.log(totalscore);

// let average = totalscore / scores.length;
// console.log(average);

// let grade;
// if(average >= 70){
//     grade = "A";
// }else if (average >= 60 ) {
//     grade = "B";
// }else if (average >= 50 ) {
//     grade = "C";
// } else{
//     grade = "F";
// }

// let student = {
//     name: studentName,
//     scores: scores,
//     average: average,
//     grade: grade,    
// };

const checkedGuest = new set();

function checkIn(guestName){
    if(checkedGuest.has(guestName)){
        console.log(guestName + " is already checked in");
    } else{
        checkedGuest.add(guestName);
        console.log(guestName + " added succesfully");
    }
}

checkIn("Ada");
checkIn("Ada");
   

