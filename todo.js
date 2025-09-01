const inputBox=document.getElementsByClassName("todo-input")[0];
const listCOntainer=document.getElementsByClassName("todo-list")[0];
const addTask=()=>{
    if(inputBox.value === ''){
        alert("You must write something!")
}
else{
    let li=document.createElement("li")
    li.innerHTML=inputBox.value
    listCOntainer.appendChild(li)
    let span=document.createElement("span")
    span.innerHTML="\u00d7"
    li.appendChild(span)
    savedata()
}
inputBox.value="";
}
listCOntainer.addEventListener("click",function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked")
        savedata()
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove()
        savedata()
    }
},false)
function savedata(){
    localStorage.setItem("data",listCOntainer.innerHTML)
}
function showTask(){
    listCOntainer.innerHTML=localStorage.getItem("data")
}
showTask()