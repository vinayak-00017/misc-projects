
function createDomElements(data){
    let parentElement = document.getElementById("mainArea");
    parentElement.innerHTML = ""
        for (let i = 0; i < data.length; i++) {
          let childElemnent = document.createElement("div");
          let grandChildElement1 = document.createElement("span");
          grandChildElement1.innerHTML = data[i].title;

          let grandChildElement2 = document.createElement("span");
          grandChildElement2.innerHTML = data[i].description;

          let grandChildElement3 = document.createElement("button");
          grandChildElement3.innerHTML = "Delete";
          grandChildElement3.setAttribute(
            "onclick",
            "deleteTodo(" + data[i].id + ")"
          );


          childElemnent.appendChild(grandChildElement1);
          childElemnent.appendChild(grandChildElement2);
          childElemnent.appendChild(grandChildElement3);

          parentElement.appendChild(childElemnent);

    }      
}

window.setInterval(()=>{
    let todos = [];
    for(let i =0 ; i< Math.floor(Math.random() * 100); i++){
        todos.push({
            title : "gym",
            description : "back"
        })
    }
    createDomElements(todos)
},1000)

