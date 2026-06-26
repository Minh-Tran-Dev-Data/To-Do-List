const inputBox = document.getElementById("addTODO1");
const list = document.getElementById("listTodo");

function AddTask() {
    if (inputBox.value.trim() === "") {
        alert("Cần nhập công việc");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
         list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7"
       li.appendChild(span);
    }
    inputBox.value="";
    saveData ()
}
list.addEventListener("click",(e)=>{
    if(e.target.tagName ==="LI"){
        e.target.classList.toggle("checked")
    saveData ()
    }
    else if(e.target.tagName = "SPAN0"){
        e.target.parentElement.remove();
   saveData ()
    }
},false)
function saveData () {
    localStorage.setItem("data",list.innerHTML)
}
function showTask(){
    list.innerHTML = localStorage.getItem("data");
}
showTask();