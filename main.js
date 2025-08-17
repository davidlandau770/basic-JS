// exe 1a
// let a = "some string";
// let b = "other string";
// a += "###" + b;
// b = a.split("###")[0]
// a = a.split("###")[1]
// console.log(a);
// console.log(b);

// exe 1b
// let c = "some string";
// let d = "other string";
// [c, d] = [d, c];
// console.log(c);
// console.log(d);

// exe 1c
// let e = "some string";
// let f = "other string";
// e += f
// f = e.slice(0, e.length - f.length + 1)
// e = e.slice(e.length - f.length, e.length, f.length)
// console.log(e);
// console.log(f);

// exe 2
// const matrix = [[1,"X",3,4,"X"],[6,7,"X",9,"x"],["x","X2",13,14,"X"],[16,"X7","x","X",20],["X",22,23,24,"X"]]
// counter = 0
// for (i of matrix) {
//     for (j of i) {
//         if (j === "X") {
//             counter++
//         }
//     }
// }
// console.log(counter);

// exe 3
// let family = { parents: {}, children: [ {name: "Ali"}, {name: "Lea"}, {name: "Mona"} ] };
// console.log(family.children[2].name); // החזרת השם האחרון
// let names = "" // החזרת כל השמות
// family.children.forEach(name => {
//     names += name.name + ",";
// });
// const newNames = names.slice(0, names.length - 1)
// console.log(newNames);

// exe 4
// const arr = [1,2,3,4,5,6,7,8,9,10];
// const newArr = []
// for (let i = arr.length -1; i >= 0; i--) {
//     newArr.push(arr[i])
// }
// console.log(newArr);

// exe 5a
// const arr = [1, "a", 3, true, 5, , 6, false, 8, { "a": "b" }, "10"];
// let counterBoolean = 0;
// let counterNum = 0;
// let counterString = 0;
// let counterObj = 0
// let counterEmpty = 0
// for (i of arr) {
//     if (typeof i === "string") {
//         counterString++;
//     }
//     if (typeof i === "boolean") {
//         counterBoolean++;
//     }
//     if (typeof i === "number") {
//         counterNum++;
//     }
//     if (typeof i === "object") {
//         counterObj++;
//     }
//     if (typeof i === "undefined") {
//         counterEmpty++;
//     }
// }
// console.log(`string: ${counterString}, number: ${counterNum}, boolean: ${counterBoolean}, object: ${counterObj}, empty: ${counterEmpty}`);

// exe 5b
// const arr = [1, "a", 3, true, 5, , 6, false, 8, , { "a": "b" }, "10"];
// const dict = {};
// let counterEmpty = 0
// for (i of arr) {
//     if (typeof i === "undefined") {
//         if ("empty" in dict) {
//             dict["empty"]++;
//         }
//         else {
//             dict["empty"] = 1;
//         }
//         continue;
//     }
//     if (typeof i in dict) {
//         dict[typeof i]++;
//     }
//     else {
//         dict[typeof i] = 1;
//     }
// }
// console.log(dict);

// exe 6
// const arr = [122,232,343,54,757,3,64,77575,23];
// const newArr = [];
// let manyComparisons = 0;
// for (i of arr) {
//     manyComparisons++;
//     if (i < 100) {
//         newArr.push(i)
//     }
// }
// console.log(newArr);
// console.log(`many comparisons: ${manyComparisons}`);

// exe 7
// const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50];
// const even = [];
// const odd = [];
// const dividingBy3 = [];
// for (i of arr) {
//     if (i % 2 == 0) {
//         even.push(i);
//     }
//     else if (i % 2 == 1) {
//         odd.push(i);
//     }
//     if (i % 3 == 0) {
//         dividingBy3.push(i)
//     }
// }
// console.log("even: ", even);
// console.log("odd: ", odd);
// console.log(`DividingBy2: ${even.length}, DividingBy3: ${dividingBy3.length}`);

// exe 8a
// const arr = [["","",""],["","",""],["","",""]]
// for (i in arr) {
//     for (j in arr[i]) {
//         if (i === j) {
//             arr[i][j] = "#";
//         }
//         if (Number(i) + Number(j) == arr.length -1) {
//             arr[i][j] = "#";
//         }
//     }
// }
// console.log(arr);

// exe 8b
// const arr = [["","",""],["","",""],["","",""]]
// for (i in arr) {
//         arr[i][i] = "#";
//         arr[i][arr.length -1 - i] = "#";
// }
// console.log(arr);

// exe 9
// const str = "Abc abc, Abd abd"
// const obj = {}
// for (i in str) {
//     if (str[i] === "," || str[i] === " ") {
//         continue;
//     }
//     if (str[i].toLowerCase() in obj) {
//         obj[str[i].toLowerCase()]++;
//     }
//     else {
//         obj[str[i].toLowerCase()] = 1;
//     }
// }
// console.log(obj);

// exe 10
// const arr = [[1,2,3],[-3,4,-5],[6,7,8]];
// const newArr = [];
// for (i of arr) {
//     for (j of i) {
//         if (j > 0) {
//             newArr.push(j)
//         }
//     }
// }
// console.log(newArr);
