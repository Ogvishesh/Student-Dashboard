const button =
document.querySelector("button");

const input =
document.getElementById("taskinput");

const list =
document.getElementById("tasklist");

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
    });

    // delete button
    const deletebtn = document.createElement("button");
    deletebtn.textContent = "delete";
    deletebtn.classList.add("delete-btn");
    

    // delete task
    deletebtn.addEventListener("click",function(){
        li.remove();
    });

    // add delete button inside li
    li.appendChild(deletebtn);

    // show task
    list.appendChild(li);

    // empty input 
    input.value = "";

});                    

input.addEventListener("keypress",function(event){
    if(event.key === "Enter"){
        button.click();
    }
});