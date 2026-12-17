/*let age=20;
let hour=24;
let greeting;
if(hour<age){ 

    greeting = "good day";
    
}else{
    greeting = "good evening";
}
console.log(greeting);*/
/*let age = 18;
let text = "you can not driver";
if(age>=18){
    text = "you can drive";
}
console.log(text);*/
/*let age = 16;
let country = "usa"
let text ="you can not drive!";
if(country ==="usa"){
    console.log('True');
    if(age>=16){
        text="you can drive";
    }else{
        text2="not drive";
    }
}
console.log(text);
console.log(text1);*/
/*let time = 24
if(time<10){
    greeting = "good morning";
}else if(time<20){
    greeting = "good day";
}else{
    greeting = "good evening";
}
console.log(greeting);*/
/*let num = -10;
if(num>0){
    console.log("positive");
}
if(num<0){
    console.log("negative");

}*/
/*let age = 20;
if(age>=18){
    console.log("eligible foe vote");

}else{
    console.log("not eliglible for vote");
}*/
/*let num = 10;
if(num % 2 == 0){
    console.log("even");
}else{
    console.log("odd");
}*/
/*let a = 25;
let b = 40;
if(a>b){
    console.log("biggest is a:",a);
}else{
    console.log("biggest number is b:",b)
}*/
/*let marks = 35;
if(marks>75){
    console.log("grade a");
    console.log("pass")
}else if(marks>=50){
    console.log("grade b")
    console.log("pass")

}else{
    console.log("grade c");
    console.log("fail")
}*/
/*let a = 10;
let b = 25;
let  c = 15;
if(a>b && a<c){
    consolr.log("biggest a",a)

}else if(b>a && b>c){
    console.log("biggest b",b)
}else{
    console.log("biggest c",c)
}*/
/*let year = 2024;
if(year%400 == 0 || year % 4 == 0){
    console.log("leap year");
}else{
    console.log("not leap year")
}*/
/*let marks = 60;
if(marks>=90 && marks<=100){
    console.log("grade A");
}else if(marks>=75 && marks<=86){
    console.log("grade B");
}else if(marks>=60 && marks<=74){
    console.log("grade c")
}else if(marks>=35 && marks<=59){
    console.log("grade d");
}else{
    console.log("fail")
}*/
/*let num = 55;
if(num % 5 == 0 && num % 11==0){
    console.log("diisible by 5");
}else{
    console.log("not divisibe");
}*/
/*let hour = 10;
if(hour>12){
    console.log("good morning");
}else if(hour>=12 && hour<=12){
    console.log("good afternoon");
}else if(hour>=17 && hour<=20){
    console.log("good evening");
}else{
    console.log("good night")
}*/
/*let day = 3;
if(day == 1){
    console.log("monday");
}else if(day==2){
    console.log("Tuseday");
}else if(day==3){
    console.log("wednesday");
}else if(day==4){
    console.log("thursday");

}else if(day==5){
    console.log("friday");
}else if(day= 6){
    console.log("saturday");

}else {
    console.log("sunday");
}*/
/*let a = 20;
let b = 10;
let operator = "*";
switch(operator){
    case"+":
        console.log("addition:",a+b);
        break;
    case"-":
        console.log("subtraction:",a-b);
        break;
    case"*":
        console.log("mult:",a*b);
    default:
        console.log("invalid oeprator");

}*/
/*let ch  = "c";
if(ch == "a" || ch =="e" || ch == "i"||ch =="o"||ch=="u"){
    console.log("vowel");
}else{
    console.log("constant");
}*/
/*let num = 456;
if(num>=100 && num<=999){
    console.log("three didgits number")
}else if(num<=-100 && num>=-999){
    console.log("three digits number")
}else{
    console.log("not a three digit number");
}*/
/*let ch = "A";
if((ch>="a" && ch<="z")||(ch>="A" && ch<="Z")){
    console.log("Alphabet")
}else if(ch>=0 && ch<=9){
    console.log("number")
}else{
    console.log("special character");
}*/
/*let units = 400;
let bill = 0;
if(units<=100){
    bill = units*2;
}else if(units<=200){
    bill = units*3;
}else if(units<=300){
    bill = units*5;
}else {
    bill = units*7;
}
console.log("electracity bill:$"+bill);*/
/*let a =6;
let b =7;
let c =8;
if(a+b>c && a+c>b && b+c>a){
    console.log("valid triangle");
}else{
    console.log("not a valid traingle")
}*/

/*for(let i=10;i>=1;i--){
    console.log(i);
}*/
/*for(let i = 1;i<=50;i++){
    if(i%2==0){
       console.log(i);
}  
    }*/

/*let s = 0;
for(let i = 1;i<=100;i++){
    s = s+i;
}
console.log(s);*/
/*for(let i = 1;i<=10;i++){
    console.log("5 x"+i+"="+(5*i));
}*/
/*let f = 1;
for(let i = 1;i<=5;i++){
    f = f*i;
}
console.log("factorail",f);*/
/*let num = 121;
let original = num;
rev = 0
while(num>0){
    n = num % 10
    rev = rev*10+n
    num = Math.floor(num/10);
}
if (original === rev){
    console.log("palindrome");
}else{
    console.log("not a palindrome");
}*/
/*let num = 7;
let cnt = 0;
if(num<=1){
    console.log("not prime")
}else{
    for(let i=1;i<=num;i++){
        if(num%i==0){
            cnt++;

        
        }
    }
    if(cnt==2){
        console.log("prime");
    }else{
        console.log("not a prime");
    }
}*/
/*let a = 0;
let b = 1;
for(let i=1;i<=10;i++){
    console.log(a);
    let c = a+b;
    a = b;
    b = c;
}*/
/*let num = 12345563;
let cnt = 0
while(num>0){
    num = Math.floor(num/10);
    cnt++;
}
console.log(cnt);*/
/*for(i=1;i<=10;i++){
    if(i==3){
        break;
    }
    console.log(i);
}*/
/*let numbers = [10,20,30,40];
let newnumbers = [...numbers];
console.log(numbers)*/
/*let a = [10, 20, 30];
let b = [40, 50, 60];
let numbers = [...a,...b]
console.log(numbers)*/

/*let student = {
    name : "venky"
};
console.log(student.address?.city);*/
/*let employee = {
    name : "venky",
    address:{
        city :"chirala",
        state :"teleangana"

    }
};
console.log(employee.address?.city);
console.log(employee.address?.state);*/
/*let students = [
    {name:"venky"},
    {name:"kiran"}
];
console.log(students[0]?.name)
console.log(students[1]?.name)
console.log(students[2]?.name)*/
/*et student = {
    name:"venky"
};
console.log(student.address.city);*/
/*let employee = {
    name:"venkty",
    address: {
        city:"chirala"
    }
};
console.log(employee.address?.city);*/
/*let employee = {
    name:"venky",
    

};
console.log(employee.phone?.number);*/
/*let student = [
    {name:"raju"},
    {name:"naveen"}
];
console.log(student[0]?.name);
console.log(student[1]?.name);
console.log(student[2]?.name);*/

/*function greet(){
    console.log("welcome to django");
}
function welcome(callback){
    callback();
}
welcome(greet);*/
/*function def(name){
    console.log("heelo" + name);
}
function run(callback){
    callback("venky");
}
run(def);*/
/*function cal(a,b){
    console.log(a+b);
}
function wel(callback){
    callback(10,20);
}
wel(cal);*/
/*let numbers = [10,20,30,40];
numbers.forEach(function(num){
    console.log(num);
});*/
/*nsole.log("start");
setTimeout(function(){
    console.log("hello")
},2000);
console.log("end");*/
/*nction hello(){
    console.log("hello");
}
function welcome(callback){
    callback();
}
welcome(hello);*/
/*nction greet(name){
    console.log("hello" + name);
}
function display(callback){
    callback("venky");
}
display(greet)*/
/*nction add(a,b){
    console.log(a+b);
}
function wel(callback){
        callback(10,20);
}
wel(add)*/
/*t student = [
    { name: "Ravi" },
    { name: "Kiran" },
    { name: "Venky" }

]
student.forEach((num)=>{
    console.log(num.name);
});*/
/*ole.log("start");
setTimeout(function(){
    console.log("learning javascript");
},30000);
console.log("end");*/
/*let mypromise = new Promise((resolve,reject)=>{

});*/
/*let mypromise = new Promise((resolve,reject)=>{
    resolve("succesful")
});
console.log(mypromise);*/
/*let mypromise = new Promise((resolve,reject)=>{
    resolve("larning javascript")
});
mypromise.then((result)=>{
    console.log(result);
});*/
/*let myPromise = new Promise ((resolve,reject)=>{
    reject ("somthing is iisue");
});
myPromise.catch((error)=>{
    console.log(error);

});*/
/*let myPromise = new Promise((resolve,reject)=>{
    reject("somthin went wrong");
    resolve("task completed");
    reject("somthin went wrong");
    
});
myPromise
       .then((result)=>{
        console.log(result);
       })
       .catch((error)=>{
        console.log(error);
       })
       .finally(()=>{
        console.log("promise finished");
       });*/
/*let myPromise = new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve("data recived");
    },3000);
});
myPromise.then((result)=>{
    console.log(result);
});*/
/*let mypromise = new Promise((resolve, reject) => {
    setTimeout(()=>{
        resolve("data recived completed in the record");
    },2000);
});
    mypromise.then((result)=>{
        console.log(result);
});*/
/*let myPromise = new Promise((resolve, reject) => {
    resolve(10);
});
myPromise
        .then((num)=>{
            console.log(num);
            return num * 2
        })
        .then((result)=>{
            console.log(result);
            return result + 10;
        })
        .then((finalresult)=>{
            console.log(finalresult);
        });*/
 /*let myPromise = new Promise((resolve, reject) => {
    resolve("hello venky");
 })
 myPromise.then((result)=>{
    console.log(result);
 });*/
 /*let myPromise = new Promise((resolve, reject) => {
    reject("somthing went wrong");
 });
 myPromise.catch((error)=>{
    console.log(error);
 }); */
/*let mypromise = new Promise((resolve, reject) => {
    resolve("task completed");
});
mypromise
        .then((result)=>{
            console.log(result);
        })
        .catch((error)=>{
            console.log(error);
        })
        .finally(()=>{
            console.log("completed succefully");
        });*/
/*let myPromise = new Promise((resolve, reject) => {
    setTimeout(()=>{
        console.log("learning promises")
    },3000)
});
myPromise.then((result)=>{
    console.log(result);
});*/
/*let p1 = Promise.resolve("html");
let p2 = Promise.resolve("css");
let p3 = Promise.resolve("javascript");
Promise.all([p1,p2,p3])
.then((results)=>{
    console.log(results)
});*/
/*async function greet() {
    return "hello venky";
    
}
console.log(greet());*/
/*async function greet() {
    return "hello world";
    
}
greet().then((result)=>{
    console.log(result);
});*/
/*let myPromise = new Promise((resolve, reject) => {
    resolve("success");
});
async function display() {
    let result = await myPromise;
    console.log(result);
    
}
display();*/
/*function getdata(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log("data recived");
        },3000)
    });
}
async function display() {
     let result = await getdata();
     console.log(result);    
}
display();*/
/*async function getUsers() {

    let response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    let data = await response.json();

    console.log(data);
}

getUsers();*/
/*async function greet() {
    return "hello venky";
    
}
console.log(greet());*/
/*let mypromise = new Promise((resolve, reject) => {
    resolve("success")
});
async function display() {
    let result = await mypromise;
    console.log(result);
    
}
display();*/
/*function getdata(){
    return new Promise((resolve, reject) => {
         setTimeout(()=>{
        console.log("learning javascript");
    },3000);
  });
}
async function display() {
    let result = await getdata();
    console.log(result);
    
}
display();*/
/*function getdata(){
    return new Promise((resolve, reject) => {
        resolve("complete task");
    });
}
     
async function display() {
    try{
        let result = await getdata();
        console.log(result);
    }
    catch(error){
        console.log(error);
    }
    
}
display();*/
/*function firsttask(){
    return Promise.resolve(10);
}
function secondtask(){
    return Promise.resolve(20);
}
async function calculate() {
    let a = await firsttask();
    let b = await secondtask();
    console.log(a+b);
    
}
calculate();*/
/*async function users() {
    let response = await fetch(
       "https://api.publicapis.org/entries"
    );
    let data = await response.json();
    console.log(data)
    
}
users();*/
/*async function greet() {
    return "hello javascript";
    
}
greet().then((result)=>{
    console.log(result);
});*/

/*function getdata(){
    return new Promise((resolve, reject) => {
        resolve("hello javascript");
    });
}
async function display() {
    let res = await getdata();
    console.log(res);
    
}
display();*/
/*async function number() {
    return 100;
    
}
number().then((result)=>{
    console.log(result);
})*/
/*async function res() {
    return new Promise((resolve, reject) => {
    setTimeout(()=>{
        console.log("taskcompleted")
    },3000);
});
    
}
async function display(){
    let result = await res();
    console.log(result);
    
}
display();*/
/*let p1 = Promise.resolve(50);
let p2 = Promise.resolve(60);
async function addnumber() {
    let num1 = await p1;
    let num2 = await p2;
    console.log(num1 + num2);
    
}
addnumber();*/
/*let p1 = Promise.resolve(20);
let p2 = Promise.resolve(30);
async function addnumber(){
    let num1 = await p1;
    let num2 = await p2;
    console.log(num1 * num2);

}
addnumber();*/
/*try{
    console.log("hello ram");
    let res = x+10;
    console.log(result);
}catch(error){
    console.log("somthing went wrong");
}*/
/*try{
    let res = x+10;
}catch(error){
    console.log(error.message);
}*/
/*try{
    console.log("try block");
    let res = 10/2;
    console.log(res);
}catch(error){
    console.log(error.message);
}finally{
    console.log("program completed");
}*/
/*async function getdata() {
    try{
    let response = await fetch(
       "https://jsonplaceholder.typicode.com/users"


    );
    let data = await response.json();
    console.log(data);
    
}catch(error){
    console.log(error.message);
}
}
getdata();*/
/*try{
    console.log("hello javascript");
}catch(error){
    console.log(error.message);
}*/
/*try{
    console.log(name);
}catch(error){
    console.log(error.message);
}*/
/*try{
    console.log("welcome");
}catch(error){
    console.log(error.message);
}finally{
    console.log("program finished");
}*/
/*let myPromise = new Promise((resolve,reject)=>{
    reject("network error");
});
async function getdata() {
    try{
    let res = await myPromise;
    console.log(res);
    
}catch(error){
    console.log(error);
}

}
getdata();*/
/*async function getUsers() {
    try{
        let response = await fetch("https://jsonplaceholder.typicode.com/users");
        let users = await response.json();
        users.forEach((user) => {
            console.log(user.name);
            
        });

    }catch(error){
        console.log(error.message);
    }
}
    
getUsers();*/
/*fetch("API_URL")
     .then((response)=>{
        return response.json();
     })
     .then((data)=>{
        console.log(data);
     })
     .catch((error)=>{
        console.log(error);
     })
*/
/*fetch("https://jsonplaceholder.typicode.com/users")
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        console.log(data);
    })
    .catch((error)=>{
        console.log(error);
    })*/
/*fetch("https://jsonplaceholder.typicode.com/users")
.then((Response)=>Response.json())
.then((data)=>{
    data.forEach((user) => {
        console.log(user.name);
        
    });
})
.catch((error)=>{
    console.log(error);
});*/
/*async function getUsers() {
    try{
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        let data = await response.json();
        console.log(data);
    }catch(error){
        console.log(error);
    }
    
}
getUsers();*/
/*async function getUsers() {
    try{
        let response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );
        if(!response.ok){
            throw new error("failed to fetch data");
        }
        let data = await response.json();
        console.log(data);
    }catch(error){
        console.log(error.message);
    }
    
}
getUsers();*/
/*fetch("API_URL")
    .then((response)=>{
        return response.json();
    })
    .then((data)=>{
        console.log(data);
    })
    .catch((error)=>{
        console.log(error);
    });*/
/*fetch("https://jsonplaceholder.typicode.com/users")
     .then((response)=>{
        return response.json();
     })
     .then((data)=>{
        console.log(data);
     })
     .catch((error)=>{
        console.log(error);
     });*/
/*fetch("https://jsonplaceholder.typicode.com/users")
     .then((response)=>response.json())
     .then((data)=>{
        data.forEach((user) => {
            console.log(user.name);
            
        });
     })
     .catch((error)=>{
        console.log(error.message);
     });*/

const API_URL = "https://6b23ec2e23a1e6774101f72a.mockapi.io/employees";

async function getEmployees() {
    try {
        let response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        let data = await response.json();

        console.log(data);

    } catch (error) {
        console.log("Error:", error.message);
    }
}

getEmployees();