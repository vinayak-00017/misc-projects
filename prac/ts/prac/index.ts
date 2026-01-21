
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

// console.log(cal(3,5,"add"))



interface Person {
    name : string
    age : number
}

export function agePrint(person:Person){
    return "hi you are " + person.age 
}

console.log(agePrint({
    name : 'ea3y',
    age : 45
}))