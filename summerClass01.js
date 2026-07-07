//Hoisting in js
console.log(name);
var name = "Mirajan Shrestha"; //shows undefined because of hoisting
console.log(name);//shows the name because of correct placement of the variable declaration and initialization

greet();//shows Hello because of hoisting
function greet() {
    console.log("Hello");
}
greet();//shows Hello because of hoisting

sayNamaste();//shows error because of hoisting, const and let are not hoisted
const sayNamaste = () => {
  console.log("Namaste");
};
sayNamaste();//function works because of correct placement


//Synchronous 
console.log("First");
console.log("Second");
console.log("Third");

//JavaScript being single-threaded, it executes code in a synchronous manner. 
function add(a, b) {
    return a + b;
}

console.log(add(10, 20));
console.log("Done");

//Asynchronous
console.log("Start");

setTimeout(() => {
    console.log("Inside Timeout");
}, 2000);

console.log("End");

console.log("Loading...");

setTimeout(() => {
    console.log("Finished");
}, 1000);

const interval = setInterval(() => {
    console.log("Running...");
}, 1000);

setTimeout(() => {
    clearInterval(interval);
}, 5000);


let count = 1;

const timer = setInterval(() => {
    console.log(count);
    count++;

    if (count > 5) {
        clearInterval(timer);
    }
}, 1000);


//Object Destructuring
const person = {
    name: "Mirajan",
    age: 20
};

const {name, age} = person;

console.log(name);
console.log(age);

//Array Destructuring
const colors = ["Red","Green","Blue"];
const [first, second] = colors;
console.log(first);
console.log(second);

//Spread Operator
const arr1 = [1,2,3];
const arr2 = [...arr1,4,5];
console.log(arr2);


const arr1 = [1,2,3];
const arr2 = [...arr1,4,5];
console.log(arr2);


//Rest Operator
function sum(...numbers){
    console.log(numbers);
}

sum(1,2,3,4);

function total(...numbers){
    return numbers.reduce((a,b)=>a+b);
}

console.log(total(10,20,30));

//Template Literals
const name="Ram";
const age=20;
console.log(`My name is ${name} and I am ${age}`);

const price=200;
console.log(`Price is Rs.${price}`);


//String manipulation
//Length
const name="Mirajan";
console.log(name.length);
//Uppercase and Lowercase
console.log("hEllo".toUpperCase());
console.log("HElLo".toLowerCase());
//Slice and Substring
const text="JavaScript";
console.log(text.slice(0,4));
console.log(text.slice(4));

const text="Programming";
console.log(text.substring(0,7));

//Replace
const text="Hello World";
console.log(text.replace("World","Herald"));
console.log(text.replace("Hello","k cha"));

//includes
console.log("JavaScript".includes("Script"));

//starts with
console.log("JavaScript".startsWith("Java"));

//ends with
console.log("JavaScript".endsWith("Script"));

//trim
const text="   Hello World   ";
console.log(text.trim());

//split
const text="Hello World";
console.log(text.split(" "));

//reverse
const name="Mirajan";
const reverse=name.split("").reverse().join("");
console.log(reverse);

//Number Conversion
const str="123";
console.log(Number(str));
console.log(parseInt(str));

console.log(parseFloat("12.45"));
console.log(String(123));

//Dates
const date=new Date();
console.log(date.toDateString());
console.log(date.toTimeString());

console.log(date.getFullYear());
console.log(date.getMonth()+1);
console.log(date.getDate());

//Unique
const arr=[1,2,2,3,4,4];
console.log([...new Set(arr)]);

const naam=["binaya","gopal","krishna","binaya","gopal"];
console.log([...new Set(naam)]);

//map
const numbers=[1,2,3];
const square=numbers.map(num=>num*num);
console.log(square);

const numbers=[1,2,3,4,5];
const even=numbers.filter(num=>num%2===0);
console.log(even);

//filter
const numbers=[1,2,3];
const square=numbers.map(num=>num*num);
console.log(square);

const ages=[12,18,25,15];
const adults=ages.filter(age=>age>=18);
console.log(adults);

//reduce
const ages=[12,18,25,15];
const adults=ages.filter(age=>age>=18);
console.log(adults);

const prices=[100,200,300];
const total=prices.reduce((sum,price)=>sum+price,0);
console.log(total);

//map and filter together
const users=[
    {name:"Ram",active:true},
    {name:"Hari",active:false},
    {name:"Sita",active:true}
];

const names=users
.filter(user=>user.active)
.map(user=>user.name);
console.log(names);

//global scope
let name="Mirajan";

function show(){
    console.log(name);
}

show();

//function scope
function test(){
    let age=20;

    console.log(age);
}

test();

//local or block scope
{
    let x=10;

    console.log(x);
}

//forEach
const numbers=[1,2,3];

numbers.forEach(num=>{
    console.log(num);
});

//find
const numbers=[10,20,30];
console.log(numbers.find(num=>num>15));

//sort
const numbers=[5,2,8,1];
numbers.sort((a,b)=>a-b);
console.log(numbers);

const numbers=[5,2,8,1];
numbers.sort((a,b)=>a-b);
console.log(numbers);

const products = [
    {
        id: 1,
        name: "Smart Phone",
        category: "electronic",
        status: true,
        price: 200000,
        make: "2024-02-02",
        model: "Iphone-13pm"
    },
    {
        id: 2,
        name: "Washing Machine",
        category: "electronic",
        status: true,
        price: 340000,
        make: "2024-04-03",
        model: "lg-234fgc"
    },
    {
        id: 3,
        name: "Cord",
        category: "wire",
        status: true,
        price: 1200,
        make: "2022-01-01",
        model: "xyz12"
    },
    {
        id: 4,
        name: "TV",
        category: "electronic",
        status: true,
        price: 1200000,
        make: "2025-01-09",
        model: "sony-123"
    },
    {
        id: 5,
        name: "PS5",
        category: "gaming",
        status: false,
        price: 2300000,
        make: "2024-09-09",
        model: "HEBU934jh"
    },
    {
        id: 6,
        name: "t-shirt",
        category: "clothing",
        status: false,
        price: 1200,
        make: "2022-03-03",
        model: "lnlervfew"
    },
    {
        id: 7,
        name: "controller",
        category: "gaming",
        status: true,
        price: 190000,
        make: "2025-12-12",
        model: "asg234"
    }
];

const electronics = products.filter(product => product.category === "electronic");
console.log("Electronics:", electronics);

const gaming = products.filter(product => product.category === "gaming");
console.log("Gaming Products:", gaming);

const available = products.filter(product => product.status);
console.log("Available Products:", available);

const unavailable = products.filter(product => !product.status);
console.log("Unavailable Products:", unavailable);

const expensive = products.filter(product => product.price > 200000);
console.log("Expensive Products:", expensive);


const names = products.map(product => product.name);
console.log("Product Names:", names);

const namePrice = products.map(product => ({
    name: product.name,
    price: product.price
}));
console.log("Name & Price:", namePrice);


const summary = products.map(product =>
    `${product.name} | ${product.category} | Rs.${product.price}`
);
console.log("Summary:", summary);

const discounted = products.map(product => ({
    name: product.name,
    originalPrice: product.price,
    discountedPrice: product.price * 0.9
}));
console.log("Discounted Products:", discounted);

const models = products.map(product => product.model);
console.log("Models:", models);



// Available Product Names
const availableNames = products
    .filter(product => product.status)
    .map(product => product.name);

console.log("Available Product Names:", availableNames);

// Gaming Product Names
const gamingNames = products
    .filter(product => product.category === "gaming")
    .map(product => product.name);

console.log("Gaming Product Names:", gamingNames);


//Total Price
const totalPrice = products.reduce((sum, product) => sum + product.price, 0);
console.log("Total Price:", totalPrice);

//Total Available Products
const availableCount = products.reduce((count, product) => {
    return product.status ? count + 1 : count;
}, 0);
console.log("Available Count:", availableCount);

//Count Products by Category
const categoryCount = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
}, {});
console.log("Category Count:", categoryCount);

const priceByCategory = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + product.price;
    return acc;
}, {});
console.log("Price By Category:", priceByCategory);

const groupedProducts = products.reduce((acc, product) => {

    if (!acc[product.category]) {
        acc[product.category] = [];
    }

    acc[product.category].push(product);

    return acc;

}, {});

console.log("Grouped Products:", groupedProducts);

const groupedNames = products.reduce((acc, product) => {

    if (!acc[product.category]) {
        acc[product.category] = [];
    }

    acc[product.category].push(product.name);

    return acc;

}, {});

console.log("Grouped Product Names:", groupedNames);

const mostExpensive = products.reduce((max, product) => {
    return product.price > max.price ? product : max;
});

console.log("Most Expensive Product:", mostExpensive);