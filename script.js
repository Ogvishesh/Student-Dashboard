const clearbtn = 
document.getElementById("clearbtn")

const button =
document.querySelector("button");

const input =
document.getElementById("taskinput");

const list =
document.getElementById("tasklist");

const themebtn =
document.getElementById("themebtn");

button.addEventListener("click",function(){
    const task = input.value ;
    
    if(task === ""){
        alert("Please Enter a Task");
        return;
    }

    // new list item
    const li = document.createElement("li");
    li.textContent = task;

    // complete task when clicked
    li.addEventListener("click",function(){
        saveTasks();
    });

    // delete button
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "delete";
    deletebtn.classList.add("delete-btn");
    

    // delete task
    deletebtn.addEventListener("click",function(event){
        event.stopPropagation();
        li.remove();
        saveTasks();
        updatecount();
    });

    // add delete button inside li
    li.appendChild(deletebtn);


    // show task
    list.appendChild(li);
    saveTasks();
    updatecount();
    

    // empty input 
    input.value = "";

});                    

input.addEventListener("keypress",function(event){
    if(event.key === "Enter"){
        button.click();
    }
});

function saveTasks(){
    localStorage.setItem("tasks",list.innerHTML);
}

function showTasks(){
    list.innerHTML = localStorage.getItem("tasks");
}
showTasks();
updatecount();

clearbtn.addEventListener("click",function(){
    list.innerHTML = "";
    localStorage.removeItem("tasks");
});

function updatecount(){
    const total = list.children.length;

    document.getElementById("taskcount").textContent = "Total tasks: " + total;
}

themebtn.addEventListener("click",function(){
    document.body.classList.toggle("light");
});
