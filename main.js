// console.log("hiiiiii")
// let a = 10 , b = 10 ;

// console.log(a+b)
// console.log(a-b)
// console.log(a*b)
// console.log(a/b)
// console.log(a%b)


// fruits =  ["banana" , "apple" ,"peru" , "chiku"]

// console.log(fruits)

// fruits.push("watermelon")
// fruits.push(10)

// console.log(fruits)

// if(a >= 18 ) 
// {
//     console.log(" allowed to user")
// }
// else{
//     console.log(" user not allowed")
// }

// for ( let i = 1 ; i<=a ;i++){
//     console.log(i)
// }


// // object in JS

// const emp1 = {
//     name : "jay rahane",
//     age : 18 ,
//     languages : ["java","C","CPP","python","php"]
// }

// console.log(emp1.languages)

// // function in JS

// function checkage(age)
// {
//     return age >= 18
// }

// res = checkage(12)

// console.log(res)

// //let age = prompt("enter age :") 
// //console.log(age)

// partyguestlist = ["jay", "ajay","vjay","sanjay","ram"]

// guest = "rawm"
// let f = 0
// for (let i = 0 ; i <= 5 ;i++ )
// {
    
//     if(partyguestlist[i] == guest)
//     {
//         console.log("welcome "+partyguestlist[i]+" in men's party !!")
//          f = 1
//     }
    
// }

// if (f==0)
//         { console.log("sorry your not invited in this party")}

// ---------------------==========  Function  ======== -------------------------------

// function add(a,b)
// {
//     return a+b;
// }

// var add1 = function(a,b){return a+b;}

//var add1 = (a,b) => { return a+b }

//  var add1 = () => console.log(" code is runnning") ;

// var res = add1();
// console.log(res)
// ==============================call back function =========================
// function suc(){
//     console.log('code is running -----------')
// }

// let add = (a,b ,suc) => {
//     var result = a+b
//     console.log(result)
//     suc();
// }

// var add = (a , b) => { return a+b; }

// console.log(add(10,20,() => { console.log("code is running")}))

//============================= API Documentation =======================================================


// var fs = require("fs");
// var os = require("os");

// var user = os.userInfo();
// console.log(user)
// console.log(user.username)

// // fs.appendFile("mynewfile1.txt", "Hello "+user.username+" content! \n", () => {
// //     console.log("file is created")
// // } )

// //console.log(fs.readFileSync("mynewfile1.txt").toString())
// fs.writeFile("mynewfile1.txt","i am Ram" , () => { console.log(" file write successfully !!")})
// console.log(os)
// console.log(fs)

//======================== file import ============================

// const db = require('./db.js')
// console.log("Also main page is loaded")

// const name = db.name;
// const age = db.age;

// console.log(name,age)
// console.log(" Calling function >> "+db.addNumber(age , 5))

//=============================== JSON & server ===================================
                         // JSON -> String (stringify)   &   String -> JSON (parse)
// JSon Object
const v1 = { "name":"ram" ,
             "age" :15 , 
             "erpno" : 1234 ,
             "skill" : ["full stack" , "DBMS" , "java" , "SQl"]
            }

//             console.log(v1)

// const res1 = JSON.stringify(v1)
// console.log(res1)

// JSON String 
const v2 = '{ "name":"ram" ,"age" :15 , "erpno" : 1234 ,"skill" : ["full stack" , "DBMS" , "java" , "SQl"]}'  

// //console.log(v2)

 const res2 = JSON.parse(v2)
 //console.log(res2.name,res2.skill)


