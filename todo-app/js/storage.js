//storage.js se tasks ko broswer ke local storage me save or load krege
const STORAGE_KEY = 'todoTasks';

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); //localstorage me text save kia
}

//saved tasks load kro, kcuh saveed nhi hai to empty array...
export function loadTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if(savedTasks === null) {
        return [];
    }

    try {
        return JSON.parse(savedTasks);
    } catch(error) {
        //agr data kharab h  to app crash ni higa
        console.error('Saved tasks cannot be read:', error);
        return [];
    }
}