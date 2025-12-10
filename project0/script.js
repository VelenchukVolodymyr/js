const classNames = {
  TODO_ITEM: 'todo-container',
  TODO_CHECKBOX: 'todo-checkbox',
  TODO_TEXT: 'todo-text',
  TODO_DELETE: 'todo-delete',
}

const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')
const inputField = document.getElementById('input-field')

function newTodo() {
  const text = inputField.value.trim()
  if (text === "") return

  // створюємо li
  const todoItem = document.createElement('li')
  todoItem.classList.add(classNames.TODO_ITEM)

  // чекбокс
  const check = document.createElement('input')
  check.type = 'checkbox'
  check.classList.add(classNames.TODO_CHECKBOX)
  check.onchange = refreshCounters

  // текст
  const label = document.createElement('span')
  label.classList.add(classNames.TODO_TEXT)
  label.textContent = text

  // кнопка видалення
  const delBtn = document.createElement('button')
  delBtn.classList.add(classNames.TODO_DELETE)
  delBtn.textContent = "X"
  delBtn.onclick = () => {
    todoItem.remove()
    refreshCounters()
  }

  // зібрати все разом
  todoItem.append(check, label, delBtn)
  list.appendChild(todoItem)

  // очистити поле
  inputField.value = ""
  refreshCounters()
}

function refreshCounters() {
  const totalTodos = list.childElementCount
  const notDone = list.querySelectorAll("input[type=checkbox]:not(:checked)").length

  itemCountSpan.innerText = totalTodos
  uncheckedCountSpan.innerText = notDone
}
