"use strict";
// function cal(a:number, b:number, c: string): number {
//  switch(c){
//     case 'add':
//         return a+b
//     case 'sub' :
//         return a-b
//     case "mul" :
//         return a*b
//     case 'div' : 
//         return a/b                
//  }   
//  return -1
// }
Object.defineProperty(exports, "__esModule", { value: true });
exports.agePrint = void 0;
function agePrint(person) {
    return "hi you are " + person.age;
}
exports.agePrint = agePrint;
console.log(agePrint({
    name: 'ea3y',
    age: 45
}));
