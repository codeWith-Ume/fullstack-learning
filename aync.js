// console.log("Hello world")
// console.log("one")
// console.log("two")
// setTimeout(() =>{
//     console.log("Heloowww");
// },2000);
// console.log("three")
// console.log("four")

// const { resolve } = require("node:dns");



//callback
// function sum(a , b) {
//     console.log(a+b);
// }

// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }

// calculator(1,2,sum);

//callbackhell
// function getData(dataId, getNextData) {
//    setTimeout(() => {
//      console.log("data", dataId);
//      if (getNextData){
//         getNextData();
//      }
//    }, 2000);
// }

// getData(1, () => {
//     getData(2, () =>{
//         getData(3, () =>{
//             getData(4)
//         })
//     });
// })

//promises
// let promise = new Promise ((resolve, reject) => {
//     console.log("Promisesssss");
//     // resolve("Succesfull")
//     reject("Some error occured")
// });

// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//            setTimeout(() => {
//             console.log("data", dataId);
//             resolve("Success")
//             if (getNextData){
//                 getNextData();
//             }
//          }, 10000);
//     });
// };

// const getPromise = () => {
//     return new Promise((resolve, reject) => {
//         console.log("Promises")
//         // resolve("success")
//         reject("network error")
//     })
// }

// let promise = getPromise();
// promise.then((res) => {
//     console.log("Promise fullfilled", res)
// })

// promise.catch((err) =>{
//     console.log("rejected", err)
// })

//promise Chain
// function asyncFunc1() {
//     return new Promise((resolve, reject) =>{
//         setTimeout(() => {
//             console.log("data1");
//             resolve("success");
//         }, 4000);
//     })
// }

// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("success");
//         }, 4000);
//     });
// }

// console.log("fetching data1...");
// asyncFunc1().then((res) => {
//     console.log("fetching data2...");
//     return asyncFunc2();

// }).then((res) => {
//         console.log("both data fetched successfully!");
// });



// //async-await
// function api() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Weather data");
//             resolve(200);
//         }, 4000);
//     })
// }

// async function getWeatherData() {
//     await api(); //1st
//     await api(); //2nd
// }

// //IIFE
// (async function () {
//     await api(); //1st
//     await api(); //2nd
// })();


//fetch api
const URL = "https://cat-fact.herokuapp.com/facts";
const factPara = document.querySelector("#fact");
const btn = document.querySelector("#btn");

const getFacts = async () => {
    try {
        console.log("getting data ...")
        let response = await fetch(URL);
        console.log(response);
        let data = await response.json();
        console.log(data);
        factPara.innerText = data[0].text;
    }catch {error} {
        console.log("Error", error);
    }
}

btn.addEventListener("click",getFacts);
