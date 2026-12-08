// console.log("Hello world");
// var a;
// a=10;
// var a="abdul";
// console.log(a);

// let b;

// b=20;
// b=25;
// console.log(b);

// const c =30;
// console.log(c);

// var a=10;
// var b="10";
// console.log(a==b);
// console.log(a===b);

// console.log(a!=b);
// console.log(a!==b);

// var mark = 10;
// var name = 'abdul';
// var present = true;
// var bigInt = 1243435343343;
// var sys = Symbol('hi');
// var a;
// var b=null;

// console.log(typeof mark);
// console.log(typeof name);
// console.log(typeof present);
// console.log(typeof bigInt);
// console.log(typeof sys);
// console.log(typeof a);
// console.log(typeof b);

// var arr = [1,2,3,4,5];
// console.log(arr);
// console.log(typeof arr);

// var obj = {
//     name : 'abdul',
//     dept : "MERN"
// }
// console.log(obj);

// var flag = true;
// if(flag)
// {
//     var a = 10;
//     console.log("condition satisfied");
// }
// console.log(a);

// var num = 10;
// if(num%2===0)
// {
//     console.log(`${num} is a even`);   
// }
// else
// {
//     console.log(num+" is a odd");
// }

// var mark = 98;
// if(mark>=90)
// {
//     console.log("O Grade");
// }
// else if(mark >=80 && marks<90)
// {
//     console.log("A+ Grade");
// }
// else if(mark>=70 && mark<80)
// {
//     console.log("A+ grade");
// }
// else
// {
//     console.log("A+ Grade");
// }

// function add( a, b)
// {
//     a=10;
//     b=20;
//     console.log(a+b);
// }

// add();

// var sub = (a,b) => {console.log(a-b)};
// sub(10,20);


// let add = (a,b) => {console.log(a+b);};
// add(10,20);

// var day = 2;
// switch(day)
// {
//     case 1:
//         console.log("Sunday");
//         break;
//     case 2:
//         console.log("Monday");
//         break;
//     case 3:
//         console.log("Tuesday");
//         break;
//     case 4:
//         console.log("Wednesday");
//         break;
//     case 5:
//         console.log("Thersday");
//         break;
//     case 6:
//         console.log("Friday");
//         break;
//     case 7:
//         console.log("Saturday");
//         break;
//     default:
//         console.log("Invalid Input");
// }

//  var arr = [1,2,3,4,5];


// var mulTwo = arr.map((n)=> n*2);
// console.log(mulTwo);

// var evenarr = arr.filter((n)=> n%2===0);
// console.log(evenarr);

// var sum = arr.reduce((tot,n) => tot+n,0);
// console.log(sum);

// var evensum = arr.filter((n)=>n%2===0).reduce((tot,n)=>tot+n,0);
// console.log(evensum);

// var squevenmul = arr.map((n)=>n*2).filter((n)=>n%2===0).reduce((mul,n)=>mul*n,1);
// console.log(squevenmul);

// var arr = [1,2];

// var newarr = [...arr,3,4,5];
// console.log(newarr);

// var stud = [
//     {
//     name:"abdul",
//     mark:99
//     },
//     {
//         name:"dev",
//         mark:90
//     }

// ];
// var newstuarr = [...stud,{name:"hari",mark:98}];
// console.log(newstuarr);

// var [m1,m2,m3,m4,m5] = [92,93,94,95,99];
// console.log(m1);

// var {name,email,mobile,mark,present} = {
//     name:"abdul",
//     email:"abdul@gamil.com",
//     mobile:92833840399,
//     mark:98,
//     present: true
// };


// console.log(name);
// console.log(email);
// console.log(mobile);
// console.log(mark);
// console.log(present);

// var arr = [1,2,3,4,5];
// for(let i in arr)
// {
//     console.log(i);
// }
// console.log("\n");
// for(let i of arr)
// {
//     console.log(i);
// }

// var obj = {
//     name:"abdul",
//     email:"abdul@gamil.com",
//     mobile:92833840399,
//     mark:98,
//     present: true
// };
// for(let key in obj)
// {
//     console.log(key);
// }
// for(let i in obj)
// {
//     console.log(obj[i]);
// }

// const result = (message) =>{
//     console.log(message);

// };

// const add = (a,b,result) => {
//     result(a+b);
// }
// add(10,20,result);

// const promise = new Promise((reject,resolve)=> {
//     var success = true;
//     if(success)
//     {
//         return resolve("API Words");
//     }
//     else
//     {
//         return reject("FETCH Failed");
//     }

// });
// promise.then((message)=>console.log(message))
//     .catch((err)=>console.log(err));

// setTimeout(()=> 
// {
//     console.log("Hello Everyone");
// },5000);

// const getData1 = ()=> {
//     return fetch("https://jsonplaceholder.typicode.com/posts");
// }
// getData1().then((res)=>res.json())
//     .then((data)=>console.log(data))
//     .catch((err)=>console.log(err));

// const getDate = async(req,res)=> {
//         try{
//             const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//             const data = await res.json();
//             console.log(data);
//         }
//         catch (err)
//         {
//             console.log(err);
//         }
// }
// getDate();



































