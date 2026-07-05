let btn = document.querySelector("button");
let ip = document.querySelector("input");
let ul = document.querySelector("ul");


btn.addEventListener("click",function(){
    let item = document.createElement("li");
    item.innerText = ip.value;
    ul.append(item);


    let del = document.createElement("button");
    del.innerText = "\u00D7";
    del.classList.add("delClass");
    // console.dir(del.classList);
    item.appendChild(del);
     
    
    console.log("clicked");
    console.log(ip.value);
    ip.value = "";
})
ul.addEventListener("click",function(e){
    if(e.target.nodeName == "BUTTON"){
       e.target.parentElement.remove();
       console.log("deleted");
    }
})

