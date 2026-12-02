//  todo.js me tasks ka logic rakhege, har func naya araay return krega, exisiting modifiy ni krega
// task structure- {id, title, description, dueDate: '2026-11-02', priority: 'low' | 'medium' | 'high', completed}

export function createTask( { title, description, dueDate, priority } ) {

  return {
    id: Date.now(), //unique id k lie current time
    title: title,
    description: description,
    dueDate: dueDate,
    priority: priority,
    completed: false,
  };

}


export function addTask(tasks, taskData) {
  
  const newTask = createTask(taskData);
  return [...tasks, newTask];

}

//jis task id pe click hoga uska completed true krna h
export function toggleTask(tasks, taskId) {
  
  return tasks.map(function(task) {
    if(task.id === taskId) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

}


export function deleteTask(tasks, taskId) {
  
  return tasks.filter(function(task) {
    return task.id !== taskId;
  });

}