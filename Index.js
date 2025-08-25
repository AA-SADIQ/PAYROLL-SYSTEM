// alert ("Abdulsamad")
// function myFunction() {
//     document.getElementById("demo").innerHTML = "Hello Dogo!";
// }
// document.getElementById("Show").innerHTML = "<h2> Dogo Done Show</h2>";

// function myFunction() {
// document.getElementById("Show2").innerHTML = "Let x,y,z";
// x=5;
// y=6;
// z=x+y;
// document.getElementById("Show2").innerHTML = "" + z;
// }

// let a="Hello";
// let b="World";
// document.getElementById("Show3").innerHTML = a + " " + b;

// document.getElementById("demo2").innerHTML = "This is a paragraph.";
// try {
//     const PI = 3.142; // This will not throw an error
//     PI = 3.14159; // This will throw an error
// } catch (error) {
//     document.getElementById("Block").innerHTML = "error" + error.message;
// }

// const Cars=["Benz", "Volvo", "BMW"
// ]
// Cars.push("Toyota"); // This will add "Toyota" to the end of the array
// Cars.pop("Benz"); // This will remove the last element from the array
// document.getElementById("Car").innerText = Cars.slice (); // This will display "volvo" & "BMW" as the 1 and third element in the array
// for (let i = 0; i < Cars.length; i++) {
//     console.log(Cars[i]);
// }

// const banks=["UBA", "Access", "Zenith", "Diamond", "Sterling"];
// for(let i = 1; i < banks.length; i++){
//     console.log(banks[i]);
// }

// const cars=["UBA", "Access","Zenith","Diamond", "Sterling"];
// let i=0;
// while (i<banks.lenght){
//     console.log(banks[i]);
//     i++;
// }

// let g = 3;
// let x =(100+50)*g;
// console.log(x);

// let text1="A";
// let text2="B";
// let result=(text1<text2);
// console.log(result);

// const userAge = 12
// Only create account for 13+
// if (userAge>= 13) {
//     console.log ("You can create account");
// } else {
//     console.log("You cannot create, You are underage");
//     console.log("Come back when you are old enough(13+)")
// }
// let day = 5;
// switch (day) {
//     case 1:
//         console.log("Monday");
//         break;
//         case 2:
//     console.log("Tuesday");
//     break;

//     default:
//         console.log("Other day");
//     break;
// }
// const weather = "Winter";
// switch (weather) {
//     case "Winter":
//         console.log("You cannot Swim");
//         break;
//     case "Sunny":
//         console.log("You can Swim");
//         break;
//     default:
//             console.log ("It Won't Work");
//             break;
// }

//  let Abdulsamad = {
//     name:'dogo',
//     Age:40
// };
// console.log (Abdulsamad);

// const bettydata ={
//     name: "Betty",
//     Age:30,
//     accountNumber: "0000000001",
//     gender: "Female",
//     "is-married": false,

// }
//console.log(bettydata.Age);
// //const age = 30
// const {name, Age, gender, accountNumber, ismarried} = bettydata;
//     console.log(name, Age, gender);
//     //coonst name, age & gender

// bettydata["pNumber"] = "12345"; //using bracket to add a value to bettydata
// bettydata.Unit = "APPO"; //Using dot to add a value to bettydata
// console.log(bettydata);

// delete bettydata.accountNumber; //to delete accountNumber from bettydata
// bettydata["is-married"]= true; //to modify the field is-married in betty data, You can also use dot
// console.log(bettydata);

//ARRAY

//const akongdata = ['Betty','Akong',25, Married, 'Appo'];
//console.log(akongdata[2]); //Using an index to access the values

// const akongdata = ['Betty','Akong',25, ['Patty',['Fatty','Ayo'],'Ratty'],'Appo'];
// console.log(akongdata[3][1][1]);

// const slice = akongdata.slice(3,5); //
// console.log(slice);

// let kele =0;
//     while (kele<10) {
//     console.log("I am Eating"); //while Loop
//     kele++;
//         console.log(kele);
//     };

//     const bettydata ={
//     name: "Betty",
//     Age:30,
//     accountNumber: "0000000001",
//     gender: "Female",
//     "is-married": false,
// };
// for (let key in bettydata) {
//     console.log('${key}: ${bettydata[key]}');
// }

//function declaration
// function myFunction () {
//     const myFunctionVariable1 = "myFunction";
//     console.log(myFunctionVariable1);

//     const myChildFunction = function () {
//         console.log(myfunctionvariable1);
//     const anotherVariable = "Another Variable";
//     console.log(anotherVariable);
//     };
//     console.logmyChildFunction();

// };

//function expression
// const myFunction2 = function () {

// };

// //Arrow Function
// const myFunction3 = () => {};

// const accountBalance = 20000;
// const amount =5000;

// const transactionStatus = () => {
//     if (amount <= accountBalance) {
//         console.log("Transaction successful");
//     } else {
//         console.log ("Insufficient Balance");
//     }
// };
// transactionStatus();

// LOGICAL OPERATOR. -> AND &&
// LOGICAL OPERATOR. -> OR ||
// LOGICAN OPERATOR. -> NOT !

// const transactionStatus = (accountBalance, amount) => {
//     if (!accountBalance || !amount) {
//         console.log("AN ERROR OCCURED");
//         return;
//     }

//     if (amount < accountBalance)  {
//         console.log ('TRANSACTION SUCCESSFUL');
//     }

//     else {
//         console.log ('Insufficient Funds')
//     }
// };

// transactionStatus(20000, 5000);

// const fullName = "John Doe";
// const greeting = "Welcome back!'";

// const myName = () => {
//     const greeting = "Hello";
//     console.log (greeting, "My name is " + fullName);

// };

// myName();
// console.log(greeting);

// const fullName = "John Doe";
// const greeting = "Welcome back!";
// const lastName = " emmanuel"

// if (fullName) {
//     const greeting = " how are you";
//     const lastName = "Smith";
//         console.log(greeting, lastName,  fullName);
// }

//LEXICAL SCOPE (THIS IS BASICALLY ABOUT FUNCTION INSIDE A FUNCTION)
// function father() {
//     let food = "Rice";
//     function son () {
//         const food = "Pizza";
//         console.log("Son food:", food);
//     }
//     son();
//     console.log("Father:", food);
// }
// father();

// const form = document.getElementById("signupForm");
// const error = document.getElementById("error");

// const handleSubmit = (e) => {
//   const name = document.getElementById("name").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const password = document.getElementById("Password").value.trim();
//   const department = document.getElementById("Department").value.trim();
//   e.preventDefault();
//   if (!email || !password || !department) {
//     error.innerText = "Please fill in all fields";
//     error.classList.add("text-red-600");
//     return;
//   }

//   console.log(`email: ${email}, password: ${password}`);
//   error.textContent = "Signup successful";
//   error.classList.remove("hidden", "text-red-600");
//   error.classList.add("text-green-600");
// };
// form.addEventListener("submit", handleSubmit);

// const checkAge = (Age) => {
//   if (Age >= 18) {
//     console.log("Adult");
//   } else {
//     console.log("Minor");
//   }
// };
// checkAge(45);

// const getGrade = (Grade) => {
//   if (Grade >= 90) {
//     console.log("A");
//   } else if (Grade <= 80) {
//     console.log("B");
//   } else if (Grade <= 70) {
//     console.log("C");
//   }
// };
// getGrade(91);

// const checkNumber = (number) => {
//   if (number % 2 === 0) {
//     console.log("Even");
//   } else {
//     console.log("Odd");
//   }
// };
// checkNumber(6);
//-----SPREAD OPERATOR-----
// const numbers = [1, 2, 3, 4, 5];
// const newNumbers = [...numbers];

// console.log(numbers);
// console.log(newNumbers);

// const numbers = [1, 2, 3, 4, 5];
// const newNumbers = [...numbers, 10, 20];
// const mergedNumbers = [...newNumbers, ...numbers];
// const mergedSingleNumbers = [newNumbers, ...numbers];

// console.log(mergedSingleNumbers);

// const user = {
//   fullName: "Alice Jones",
//   age: 80,
// };

// const newObject = {
//   ...user,
//   gender: "Female",
//   rank: "Capt",
// };

// const newObject2 = {
//   user,
//   gender: "female",
// };

// console.log(newObject2);

//FUNCTION ARGUEMENTS EXPANSION
// const fullName = (name, lastName) => {
//   console.log(name, ...lastName);
// };

// fullName("Sadiq", "Dogo");

//-------REST OPERATOR-----
// const numbers = [1, 2, 3, 4, 5];
// const [num1, num2, ...others] = numbers;
// console.log(num1);
// console.log(num2);
// // console.log(num3);
// console.log(...others);

// const classIT = ["kigbu", "Pam", "Zaria", "KB", "Api"];
// const [classCaptain, asstClassCaptain, ...otherClassMembers] = classIT;
// console.log(classCaptain);
// console.log(asstClassCaptain);
// console.log(...otherClassMembers);

//-----OBJECTS------
// const user = {
//   name: "Alice",
//   gender: "Female",
//   Age: 26,
//   MaritalStatus: "Single",
//   hobby: ["Driving", "Dancing"],
// };

// const { name, MaritalStatus, ...otherData } = user;
// console.log(name);
// console.log(MaritalStatus);
// console.log(otherData);

//--ASYNCHRONOUS JS----
// console.log("Kabir and Zaria");
// setTimeout(() => {
//   console.log("Eat Shit");
// }, 5000);

// function fetchData(callback) {
//   setTimeout(() => {
//     callback("Kabir and Zaria");
//   }, 5000);
// }

// const callback = (dogo) => {
//   console.log("dogo");
// };

// fetchData(callback);
// fetchData((dogo) => {
//   console.log(dogo);
// });

//---PROMISE----
// const flightPayment = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("PAYMENT SUCCESSFUL");
//   }, 2000);

//   setTimeout(() => {
//     resolve("PAYMENT DECLINED");
//   }, 5000);
// });

// flightPayment
//   .then((paymentStatus) => console.log(paymentStatus))
//   .catch((error) => console.log(error));

// const Data = () => {
//   fetch("https://jsonplaceholder.typicode.com/users")
//     .then((response) => {
//       console.log(response);
//       if (!response.ok) throw new Error("Network Error");
//       return response.json();
//     })
//     .then((result) => console.log(result))
//     .catch((error) => console.log(error));
// };
// Data();

const fetchData = async () => {
  try {
    const apiResponse = await fetch(
      "https://jsonplaceholder.typicode.com/users",
      {}
    );
    if (!apiResponse.ok) {
      console.log("we did not get an ok response:");
    }
    //Log User in
    const data = await apiResponse.json(); //Save thgis data on the frontend

    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
fetchData();
