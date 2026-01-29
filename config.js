let to_do_list = []
const to_dofield = document.getElementById("to-do")
const due_date = document.getElementById("date-to-do")
const add_to_list = document.getElementById("js-button")
const display_js = document.getElementById("display")
add_to_list.addEventListener("click",()=>{
  to_do_list.push({
    todo : to_dofield.value,
    do_date : due_date.value
  })
  storeToLocal()
  renderTodo()
  to_dofield.value = ""
  due_date.value = ""
})
function renderTodo(){
  let updateTo = ""
  to_do_list.map(todo=>{
    updateTo += `<div class="display-cont">
      <p>${todo.todo}</p>
      <p>${todo.do_date}</p>
      <button data-todo="${todo.todo}" id="del-butt">Delete</button>
    </div>`
  })
  
  display_js.innerHTML = updateTo
  document.querySelectorAll("#del-butt").forEach(button=>{
    button.addEventListener("click",()=>{
      const todo_duty = button.dataset.todo
      let cart = []
      to_do_list.forEach(todo=>{
        if(todo.todo !== todo_duty){
          cart.push(todo)
        }
      })
      to_do_list = cart
      storeToLocal()
      renderTodo()
    })
  })
}

function storeToLocal(){
  localStorage.setItem("item",JSON.stringify(to_do_list))
}

const listFromLocal = JSON.parse(localStorage.getItem("item"))
if(listFromLocal){
  to_do_list = listFromLocal
  renderTodo()
}