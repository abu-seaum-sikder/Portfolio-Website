console.log("My name is Abu Seaum Sikder")

console.log("I am learning Javascript")

console.log(100)

console.log(50 + 70)

console.log(100 - 40)

console.log(10 * 5)

console.log(100 / 4)



let firstName = "Abu Seaum";
let age = 20;
let city = "dhaka";

console.log(firstName);
console.log(age);
console.log(city);

age = 21;

console.log(age);

const country = "Bangladesh";

console.log(country);

let x = 50;
let y = 25;

console.log(x + y);
console.log(x - y);
console.log(x * y);
console.log(x / y);




let fullName = "Abu Seaum";
let age2 = 20;
let isDeveloper = true;
let address;
let email = null;

console.log(typeof fullName);
console.log(typeof age2);
console.log(typeof isDeveloper);
console.log(typeof address);
console.log(typeof email);







function wlcome(){
    console.log("Welcome")
}

wlcome();

function greet(name){
    console.log("Hello " + name)
}

greet("Yasin");
greet("RAhim");





function seyName(){
    console.log("Abu Seaum Sikder");
}
seyName();



function sum(a, b){
    console.log(5 + 15);
}
sum();



function multiply(a, b){
    return(5 + 5);
}
let ddd = multiply();
console.log(ddd)



const ma = () => {
    console.log("ma");
}
ma();


const baba = (n) => {
    return n * n;
}
console.log(baba(5));



function isAbult(age){
    if(age >= 18){
        console.log("Abult");
    }else{
        console.log("Not Adult");
    }
}
isAbult(30);
isAbult(17);


function add(a, b){
    return(a + b);
}
console.log(add(50, 40));


function subtract(a, b){
    return(a - b);
}
console.log(subtract(50, 40));


function multiply(a, b){
    return(a * b);
}
console.log(multiply(50, 40));


function divide(a, b){
    return(a / b);
}
console.log(divide(50, 2));


let parson = {
    name: "Yasin",
    age: 22,
};
console.log(parson.age);



let modile = {
    brand: "samsung",
    price: 25000,
};
console.log(modile.price);



let book = {
    name: "javascript",
    price: 500,
};
book.price = 600;
console.log(book.price);


let student = {
    name:"yasin",
    skills: ["HTML", "CSS", "Javascript"],
};
console.log(student.skills[2]);



let student2 = {
    name:"yasin",
    address: {
        city: "Dhaka",
        country: "Bangladesh",
    }
};
console.log(student2.address.country);



let fruits = ["mango", "banana", "apple"];
console.log(fruits);



let colors = ["Red", "Green"];
colors.push("blue");
console.log(colors);


let numbers = [10, 20, 30]
numbers.pop();
console.log(numbers);


let naems = ["Rahim", "Karim"];
naems.unshift("Yasin");
console.log(naems);


let skills = ["HTML", "CSS", "JavaScript"];
skills[1] = "Tailwind CSS";
console.log(skills);



for(let i=1; i <= 20; i++){
    console.log(i);
}


for (let j = 20; j >= 1; j--){
    console.log(j);
}



for (let k=0; k <= 50; k+=2){
    console.log(k);
}


let skills2 = ["Mango", "Apple", "Banana","Orange"];
for (let l=0; l<skills2.length; l++){
    console.log(skills2[l]);
}


for (let m = 1; m <= 10; m++){
    if(m==7){
        break;
    }
    console.log(m);
}


let students = ["Rahim", "Karim", "Hasan", "Yasin", "Sakib"];
for (n=0; n<students.length; n++){
    if(n==3){
        continue;
    }

    console.log("Student: " + students[n]);
}



let numbers3 = [10,20,30];
numbers3.forEach(function(num){
    console.log(num);
});



let fruits2 = ["Mango", "Apple", "Banana"];
fruits2.forEach((fruits3)=>{
    console.log(fruits3);
});



let numbers4 = [10,20,30];
let result = numbers4.map((num2)=>{
    return num2 + 3;
});
console.log(result);



let numbers5 = [10,20,30,40];
let result2 = numbers5.filter(function(num3){
    return num3 > 20;
});
console.log(result2);



let numbers6 = [5, 10, 15, 20, 25];
numbers6.forEach((num4)=>{
    console.log(num4);
});


let numbers7 = [5, 10, 15, 20, 25];
let result3 = numbers7.map((num5)=>{
    return num5 * 3;
});
console.log(result3)



let numbers8 = [5, 10, 15, 20, 25];
let result4 = numbers8.filter((num6)=>{
    return num6 > 15;
});
console.log(result4);
