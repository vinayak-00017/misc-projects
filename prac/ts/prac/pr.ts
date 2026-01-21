// type Input = number[] | string[]


// function getFirstEle<T>(arr:T[]){
//     return arr[0]
// }

// let ans1 = getFirstEle<string>(["one","two","three"])
// console.log(getFirstEle([1,2,4]))



// function swap<T,S>(a:T,b:S):[S,T]{
//     return [b,a]
// }

// let ans = swap("sting",5)


interface Todo{
    title : string;
    description : string;
    id : number;
    done: boolean
}

type UpdateTodoInput = Partial<Todo>;