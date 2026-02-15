window.addEventListener("load",showTasks);
let container = document.querySelector(".container");
let addbtn = document.querySelector(".addbutton");
let allbtn = document.getElementById("filterAll");
let donebtn=document.getElementById("filterDone");
let notdonebtn=document.getElementById("filterNotDone");
let input = document.querySelector("input");
let ul = document.querySelector("ul");
let tasks;
if (!localStorage.getItem("todo")) {
  tasks = [];
} else {
  tasks = gettask(); 
}
addbtn.addEventListener("click", () => {
  if (input.value != "") {
    let text = input.value;
    createTask(text);
    savetask(text);
    input.value = "";
  }
});
ul.addEventListener('click', (e) => {

    // حذف
    if(e.target.closest('.closeBtn')){
        let li = e.target.closest('li');
        removeTask(li);
    }

    // ویرایش
    if(e.target.closest('.editBtn')){
        let li = e.target.closest('li');
        let oldText = li.querySelector('.task-text').innerText;
        let newText = prompt("ویرایش کار:", oldText);

        if(newText && newText.trim() !== ""){
            // برو داخل آرایه
            let index = tasks.indexOf(oldText);
            tasks[index] = newText;

            // ذخیره در لوکال
            localStorage.setItem('todo', tasks);

            // تغییر در UI
            li.querySelector('.task-text').innerText = newText;
        }
    }

    // done / undone
    if(e.target.nodeName === 'LI'){
        e.target.classList.toggle('done');
    }
});

function createTask(text){
    let li = document.createElement('li');

    li.innerHTML = `
    
<div>
  <span class="task-text">${text}</span>
</div>
<div class="icons">    
  <span class="editBtn" >
  <i class="fa-solid fa-pen-to-square"></i>
  </span>
  <span class="closeBtn"><i class="fa-solid fa-trash-can"></i></span>
</div>
    `;

    ul.appendChild(li);
    return li;
}
function removeTask(li){
    let text = li.querySelector('.task-text').innerText;
    li.remove();
    tasks = tasks.filter(t => t !== text);
    localStorage.setItem('todo', tasks);
}

function savetask(text) {
  tasks.push(text);
  localStorage.setItem("todo", tasks);
}
function gettask() {
  return localStorage.getItem("todo").split(",");
}
function showTasks(){
     for (let tasktext of gettask()) {
      createTask(tasktext);
    }
}
allbtn.addEventListener ("click", ()=> {
    document.querySelectorAll("ul li").forEach(li => li.style.display = "block");
}
) ;
donebtn.addEventListener ("click",()=> {
    document.querySelectorAll("ul li").forEach(li => {
        li.classList.contains("done")
            ? li.style.display = "block"
            : li.style.display = "none";
    });
}) ;

notdonebtn.addEventListener ("click",()=> {
    document.querySelectorAll("ul li").forEach(li => {
        li.classList.contains("done")
            ? li.style.display = "none"
            : li.style.display = "block";
    });
}) ;
