function openTodo() {

    document.getElementById("homePage").style.display = "none";

    document.getElementById("todoPage").style.display = "block";

    showDateTime();
}

function showDateTime() {

    let today = new Date();

    document.getElementById("dateTime").innerText =
        today.toLocaleString();
}

function addTask() {

    let input = document.getElementById("taskInput");

    let taskText = input.value.trim();

    if (taskText === "") {

        alert("Please enter a task");

        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    let span = document.createElement("span");

    span.innerText = taskText;

    span.className = "task-text";

    checkbox.onchange = function () {

        if (checkbox.checked) {

            span.classList.add("completed");
        }
        else {

            span.classList.remove("completed");
        }

        updateTaskCount();
    };

    let actionDiv = document.createElement("div");

    actionDiv.className = "actions";

    let editBtn = document.createElement("button");

    editBtn.innerText = "Edit";

    editBtn.className = "edit-btn";

    editBtn.onclick = function () {

        let newTask = prompt("Edit Task", span.innerText);

        if (newTask) {

            span.innerText = newTask;
        }
    };

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function () {

        li.remove();

        updateTaskCount();
    };

    actionDiv.appendChild(editBtn);

    actionDiv.appendChild(deleteBtn);

    li.appendChild(checkbox);

    li.appendChild(span);

    li.appendChild(actionDiv);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateTaskCount();
}

function updateTaskCount() {

    let total =
        document.querySelectorAll("#taskList li").length;

    let completed =
        document.querySelectorAll(
            '#taskList input[type="checkbox"]:checked'
        ).length;

    let pending = total - completed;

    document.getElementById("taskCount").innerText =
        "Total Tasks: " + total +
        " | Completed: " + completed +
        " | Pending: " + pending;
}

function clearAllTasks() {

    document.getElementById("taskList").innerHTML = "";

    updateTaskCount();
}

function searchTask() {

    let searchValue =
        document.getElementById("searchTask")
            .value
            .toLowerCase();

    let tasks =
        document.querySelectorAll("#taskList li");

    tasks.forEach(function (task) {

        let text =
            task.querySelector(".task-text")
                .innerText
                .toLowerCase();

        if (text.includes(searchValue)) {

            task.style.display = "flex";
        }
        else {

            task.style.display = "none";
        }
    });
}