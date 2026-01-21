let arr = str.split(" ")
    let ansArr = [];

    for(let i = 0 ; i< arr.length ; i++){
        if(!(arr[i].length === 0)){
            ansArr.push(arr[i])
        }
    }
    
    return ansArr.join(" ")