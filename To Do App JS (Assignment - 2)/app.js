let tasks = [];

const addButton = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');


addButton.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});


function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        return;
    }

    // task objct
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // add task object to our tasks array
    tasks.push(task);

    // clear the input box
    taskInput.value = '';

    saveTasks();
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
        return;
    } else {
        emptyState.style.display = 'none';
    }

    for (const task of tasks) {
        const li = document.createElement('li');
        li.className = 'task-item';

        if (task.completed) {
            li.classList.add('completed');
        }

        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = task.text;
        li.appendChild(span);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'task-actions';

        // complete button
        const completeBtn = document.createElement('button');
        completeBtn.className = 'btn-complete';
        completeBtn.innerHTML = '✔';
        completeBtn.dataset.action = 'complete';
        actionsDiv.appendChild(completeBtn);

        // delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-delete';
        deleteBtn.innerHTML = '✖'; // X mark
        deleteBtn.dataset.action = 'delete'; 
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(actionsDiv);
        
        // Set a data-id attribute
        li.dataset.id = task.id;

        taskList.appendChild(li);
    }
}


taskList.addEventListener('click', (event) => {
    // find which button was clicked complete or delete
    const action = event.target.dataset.action;
    
    if (!action) return;

    const li = event.target.closest('.task-item');
    const taskId = Number(li.dataset.id);

    if (action === 'delete') {
        deleteTask(taskId);
    } else if (action === 'complete') {
        toggleComplete(taskId);
    }
});


// delete a task using .filter()
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

// toggle complete status using .map()
function toggleComplete(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });
    saveTasks();
    renderTasks();
}

// save tasks inn browser's local storage
function saveTasks() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

// load tasks from local storage when the page loads
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem('myTasks');
        
        if (!savedTasks) return;
        tasks = JSON.parse(savedTasks);
        
    } catch (error) {
        console.error("Failed to load tasks from Local Storage:", error);
        tasks = [];
    }
}

loadTasks();
renderTasks();



