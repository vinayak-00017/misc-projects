
function logResponseBody(jsonBody){
    console.log(jsonBody)
}

function callback(result){
    result.json().then(logResponseBody)
}


let sendObj = {
    method : "GET"
}

fetch("http://localhost:3000/?counter=100",sendObj).then(callback)