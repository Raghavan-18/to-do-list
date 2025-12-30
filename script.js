let todoList = [{
  name: "",
  date: "",
}];
const input = document.querySelector('.add-input');
input.addEventListener('keydown', function(event) {// enter key code
  if (event.key === 'Enter') {
    addTask();
  }
});
function displayTasks() {
  let val1 = "", val2 = "", val3 = "";
  for (let i = 0; i < todoList.length; i++) {
    const { name, date } = todoList[i];
    if (!name) continue;
    val1 += `<div class="row">${name}</div>`;
    val2 += `<div class="row">${date}</div>`;
    val3 += `
      <div class="row">
        <button class="delete" onclick="
          todoList.splice(${i},1);
          displayTasks();
        ">Delete</button>
      </div>`;
  }

  document.querySelector(".tasks").innerHTML = val1;
  document.querySelector(".date-task").innerHTML = val2;
  document.querySelector(".button").innerHTML = val3;
}

function addTask() {// adding task to the list
  const val = document.querySelector('.add-input');
  const task = val.value.trim();
  const date = document.querySelector('.add-date').value;
  if (task === "") { 
    alert('Please enter a task');
  } else {
    todoList.push({name: task, date: date});
    displayTasks();      // 🔴 IMPORTANT
    val.value = "";      // clear input
  }
}

