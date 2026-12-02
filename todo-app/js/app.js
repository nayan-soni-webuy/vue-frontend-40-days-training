// app.js main file....

import { loadTasks, saveTasks } from "./storage.js";
import { addTask, toggleTask, deleteTask } from './todo.js';

const taskForm = document.getElementById('task-form');

const titleInput = document.getElementById('task-title');
const descriptionInput = document.getElementById('task-description');
const dueDateInput = document.getElementById('task-due-date');
const priorityInput = document.getElementById('task-priority');

const taskList = document.getElementById('task-list');

const taskCount = document.getElementById('task-count');
const emptyMessage = document.getElementById('empty-message');

// index.html load hote hi saved tasks load kro 
let tasks = loadTasks();

//'high' -> 'High'
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

// 2026-11-02 => 2 Nov 2026
function formateDueDate(dueDate) {
    const date = new Date(dueDate + 'T00:00:00');
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

// list item me edit or dlt btn 
function createIconButton(iconClass, buttonClass, label) {
    
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'icon-btn ' + buttonClass;
    button.setAttribute('aria-label', label);

    const icon = document.createElement('i');

    icon.className = iconClass;
    button.appendChild(icon);

    return button;
}

//index pe tasks show krega... showTasks() {}
function showTasks() {
    
    taskList.innerHTML = ''; //clear old

    taskCount.textContent = tasks.length + (tasks.length === 1 ? 'Task': 'Tasks');
    emptyMessage.hidden = tasks.length > 0;

    tasks.forEach(function (task) {
        const listItem = document.createElement('li');
        listItem.className = 'task';
        listItem.dataset.id = task.id; //click pr pta chale konsa task h...
        if(task.completed) {
            listItem.classList.add('completed');
        }

        // item strip ki upar wali row jisme checkbox, title, badge dikega
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', 'Mark "' + task.title + '" as completed');

        const title = document.createElement('span');
        title.className = 'task-title';
        title.textContent = task.title; //textContent se user ka text safe rehta h

        //always show priority badge
        const priorityBadge = document.createElement('span');
        priorityBadge.className = 'badge badge-' + task.priority;
        priorityBadge.textContent = capitalize(task.priority);

        const topRow = document.createElement('div');
        topRow.className = 'task-top';
        topRow.append(checkbox, title);

        // task complete ho to priorty k left me 'completed;
        if(task.completed) {
            const completedBadge = document.createElement('span');
            completedBadge.className = 'badge badge-completed';
            completedBadge.textContent = 'Completed';
            topRow.appendChild(completedBadge);
        }

        topRow.appendChild(priorityBadge);

        // bottom row => due date, edit/dlt btn's
        const dueDate = document.createElement('span');
        dueDate.textContent = 'Due: ' + formateDueDate(task.dueDate);
        
        // edit func avi ni bana h 
        const editButton = createIconButton('fa-solid fa-pen', 'edit-btn', 'Edit task');
        const deleteButton = createIconButton('fa-solid fa-trash', 'delete-btn', 'Delete task');

        const actions = document.createElement('div');
        actions.className = 'task-actions';
        actions.append(editButton, deleteButton);

        const bottomRow = document.createElement('div');
        bottomRow.className = 'task-bottom';
        bottomRow.append(dueDate, actions);




        listItem.append(topRow, bottomRow);
        taskList.appendChild(listItem);


    });
}

//index page open hote hi list dikhayga
showTasks();

// task save krna h aur screen bhi update krna h 
function updateTasks(newTasks) {
    tasks = newTasks;
    saveTasks(tasks);
    showTasks();
}


//########## add task on form submit ############## 
taskForm.addEventListener('submit', function(event) {
    
    event.preventDefault(); //page reload na ho

    const title = titleInput.value.trim(); 
    if(title === '') {
        return; //spaces avoid krega toitle me
    }

    const newTaskData = {
        title: title,
        description: descriptionInput.value.trim(), //(optional)
        dueDate: dueDateInput.value,
        priority: priorityInput.value,
    };

    updateTasks(addTask(tasks, newTaskData));
    //reset
    taskForm.reset();
    titleInput.focus();

});


//########## dlt btn click pe dlt task aur checbox check pe show 'completed' badge ##############
taskList.addEventListener('click', function(event) {

    const listItem = event.target.closest('li');

    if(listItem === null)  return;

    const taskId = Number(listItem.dataset.id);

    if(event.target.type === 'checkbox') {
        updateTasks(toggleTask(tasks, taskId));
    }

    if(event.target.closest('.delete-btn')) {
        updateTasks(deleteTask(tasks, taskId));
    }


});



