const addTaskBtn = document.querySelector(".add-task__btn");
const modalScreen = document.querySelector(".modal-screen");
const modalCancelBtn = document.querySelector(".modal-cancel__btn");
const boxInnerExit = document.querySelector(".box-inner__exit");
const AddToDoBtn = document.querySelector(".modal-add__btn");
const newTodoInput = document.querySelector(".new-todo");
const todosContainer = document.querySelector(".list-box");
const sortMenuElem = document.querySelector(".types-text");
const sortMenuItems = document.querySelectorAll(".types-list__item");

let todosArchive = JSON.parse(localStorage.getItem("todos")) || [];

function showModal() {
  modalScreen.classList.remove("hidden");
}
function hideModal() {
  modalScreen.classList.add("hidden");
}
function addNewToDo() {
  const newTodoInputValue = newTodoInput.value;
  const newTodoObject = {
    id: todosArchive.length + 1,
    title: newTodoInputValue,
    isCompleted: false,
  };
  todosArchive.push(newTodoObject);
  newTodoInput.value = "";
  saveTodoInlocal(todosArchive);
  showNewTodo(todosArchive);
  hideModal();
}
function saveTodoInlocal(todosArray) {
  localStorage.setItem("todos", JSON.stringify(todosArray));
}
function showNewTodo(shownTodos) {
  todosContainer.innerHTML = "";
  shownTodos.forEach(function (tasks) {
    todosContainer.insertAdjacentHTML(
      "beforeend",
      `
      <div class="list-items">
        <div class="list-item">
            <button class="complete-btn" onclick="isCompleteTaskHandler(${tasks.id})">
              <img src=${tasks.isCompleted ? `./images/completed.svg` : `./images/un-completed.svg`}>
            </button>
            <p class="item__title">${tasks.title}</p>
            <button class="delete-btn" onclick="deleteTask(${tasks.id})">حذف</button>
        </div>
      </div>
      `,
    );
  });
}
function loadTasksFromLocal() {
  showNewTodo(todosArchive);
}
function deleteTask(tasksId) {
  const selectedTask = todosArchive.findIndex(function (tasks) {
    return tasks.id === tasksId;
  });
  todosArchive.splice(selectedTask, 1);
  showNewTodo(todosArchive);
  saveTodoInlocal(todosArchive);
}
function isCompleteTaskHandler(todoId) {
  todosArchive.some(function (todos) {
    if (todos.id === todoId) {
      if (todos.isCompleted) {
        todos.isCompleted = false;
        return true;
      } else {
        todos.isCompleted = true;
        return true;
      }
    }
  });
  saveTodoInlocal(todosArchive);
  showNewTodo(todosArchive);
}
function sortMenuHandler(event) {
  const choosenSortData = event.target.dataset.type;
  const choosenSortElem = event.target.innerHTML;
  switch (choosenSortData) {
    case "completed":
      const completedTasks = todosArchive.filter(function (todos) {
        return todos.isCompleted === true;
      });
      showNewTodo(completedTasks);
      sortMenuElem.innerHTML = choosenSortElem;
      break;

    case "uncompleted":
      const UnCompletedTasks = todosArchive.filter(function (todos) {
        return todos.isCompleted === false;
      });
      showNewTodo(UnCompletedTasks);
      sortMenuElem.innerHTML = choosenSortElem;
      break;

    default:
      showNewTodo(todosArchive);
      sortMenuElem.innerHTML = choosenSortElem;
      break;
  }
}

addTaskBtn.addEventListener("click", showModal);
modalCancelBtn.addEventListener("click", hideModal);
boxInnerExit.addEventListener("click", hideModal);
AddToDoBtn.addEventListener("click", addNewToDo);
sortMenuItems.forEach(function (items) {
  items.addEventListener("click", sortMenuHandler);
});
