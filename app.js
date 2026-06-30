const inputTaskText = document.getElementById("taskInput");
const formInput = document.getElementById("formInput");
const taskBoxList = document.getElementById("taskboxlist")
const toDoList = [];

formInput.addEventListener("submit",(e)=>{
    e.preventDefault();
    if (inputTaskText.value.trim() === ""){
        return;
    }else{
        toDoList.push(inputTaskText.value);
        inputTaskText.value = "";
        taskBoxList.innerHTML = "";
        console.log(toDoList);
        
        toDoList.forEach((elem)=>{
        taskBoxList.innerHTML+=`
                <div class="taskbox">
                    <p>${elem}</p>
                    <button class="delBtn">delete</button>
                </div>`
    })
    }
});

taskBoxList.addEventListener("click", (e) => {

    if(e.target.classList.contains("delBtn")){
    const taskBox = e.target.parentElement;
    const text = taskBox.querySelector('p').textContent;

    const index = toDoList.indexOf(text);
    toDoList.splice(index, 1);
    console.log(toDoList);

        taskBoxList.innerHTML = "";
         toDoList.forEach((elem)=>{
        taskBoxList.innerHTML+=`<div class="taskbox">
                    <p>${elem}</p>
                    <button class="delBtn">delete</button>
                </div>`
    })
    }

     if(e.target.tagName === 'P'){
         e.target.classList.toggle("done");
    }
});