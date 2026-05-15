const todo = document.querySelector(".novo_todo")
const criarTodo = document.querySelector(".criar_todo")
const lista = document.querySelector(".lista")

let todos = []

criarTodo.addEventListener("click", (e) => {

    e.preventDefault()

    let todoValue = todo.value

    if (todoValue.trim() == "") {

        console.log("Nenhuma tarefa adicionada")

    } else {

        const tarefa = novaTarefa(todoValue)

        todos.push(tarefa)

        lista.appendChild(tarefa)

        todo.value = ""
    }

})

function novaTarefa(titulo) {

    let text = document.createElement("p")
    let box = document.createElement("div")
    let checkbox = document.createElement("input")
    let del = document.createElement("button")

    checkbox.type = "checkbox"

    del.innerHTML = "X"

    box.classList.add("todo_tarefa")

    text.innerHTML = titulo

    checkbox.addEventListener("click", () => {

        if (checkbox.checked) {
            text.classList.add("mark")
        } else {
            text.classList.remove("mark")
        }

    })

    del.addEventListener("click", () => {

        box.remove()

        todos = todos.filter(item => item !== box)

    })

    box.appendChild(checkbox)
    box.appendChild(text)
    box.appendChild(del)

    return box
}

document.querySelector(".todas").addEventListener("click", (e) => {

    e.preventDefault()

    lista.innerHTML = ""

    todos.forEach(element => {
        lista.appendChild(element)
    })

})

document.querySelector(".espera").addEventListener("click", (e) => {

    e.preventDefault()

    lista.innerHTML = ""

    todos.forEach(element => {

        if (!element.querySelector("input").checked) {
            lista.appendChild(element)
        }

    })

})

document.querySelector(".concluidas").addEventListener("click", (e) => {

    e.preventDefault()

    lista.innerHTML = ""

    todos.forEach(element => {

        if (element.querySelector("input").checked) {
            lista.appendChild(element)
        }

    })

})