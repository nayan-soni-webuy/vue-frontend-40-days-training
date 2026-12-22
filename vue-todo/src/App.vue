<template>
  <div class="wrapper">
    <h1>Todo App</h1>

    <div class="input-row">
      <input type="text" placeholder="add task here" v-model="newTask" />
      <button @click="addTask">Add</button>
    </div>


    <input type="text" class="search-input" placeholder="search here" v-model="search" />

    <div class="filters">
      <button 
        @click="activeFilter = f" 
        v-for="f in filters" 
        :key="f" 
        :class="{active: activeFilter === f}">
        
        {{ f }}

      </button>
    </div>

    <ul class="task-list">
      <li 
        v-for="task in filteredTasks" 
        :key="task.id" 
        :class="{ done: task.completed, editing: editingId === task.id }"
      >

        <template v-if="editingId === task.id">
          <input 
            type="text" 
            v-model="editingBuffer" 
            class="edit-input" 
            @keyup.enter="finishEdit(task)" 
            @keydown.esc="cancelEdit"
            @blur="finishEdit(task)"
            :ref="(el) => el && el.focus()"
          />
        </template>

        <template v-else>
          <button class="delete" @click="removeTask(task.id)">X</button>
          <button class="fav" @click="toggleFav(task)">
            {{ task.favorite ? '★' : '☆' }}
          </button>
          <input type="checkbox" v-model="task.completed" />
          <span @click="startEdit(task)">{{ task.text }}</span>
        </template>

      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';

const newTask = ref('');
const tasks = ref([])

function addTask() {
  const text = newTask.value.trim()

  if (!text) {
    return;
  }

  tasks.value.push({
    id: Date.now(),
    text: text,
    completed: false,
    favorite: false,
  });

  // after the task is added into array clean the input  
  newTask.value = '';

  // console.log(tasks);
}

function removeTask(id) {
  tasks.value = tasks.value.filter((t) => t.id != id)
}

const editingId = ref(null)
const editingBuffer = ref('')

function startEdit(task) {
  editingId.value = task.id
  editingBuffer.value = task.text
}

function cancelEdit() {
  editingId.value = null
  editingBuffer.value = ''
}

function finishEdit(task) {
  if (editingId.value !== task.id) {
    return;
  }

  const trimmed = editingBuffer.value.trim();

  if (!trimmed) {
    removeTask(task.id)
  } else {
    task.text = trimmed
  }

  cancelEdit()
}

function toggleFav(task) {
  task.favorite = !task.favorite
}

const search = ref('')
const activeFilter = ref('All')
const filters = ['All', 'Completed', 'Incomplete', 'Favorites']

const filteredTasks = computed(
  () => {
    return tasks.value
    .filter(t => t.text.toLowerCase().includes(search.value.toLowerCase()))
    .filter(t => {
      if(activeFilter.value === 'Completed') return t.completed;
      if(activeFilter.value === 'Incomplete') return !t.completed;
      if(activeFilter.value === 'Favorites') return t.favorite;
      return true; //it returns all items...
    })
    ;
  }
);

watch(tasks, () => {
  localStorage.setItem('tasks', JSON.stringify(tasks.value));
}, {deep: true},);

onMounted(() => {
  const saved = localStorage.getItem('tasks')
  if(saved) {
    tasks.value = JSON.parse(saved)
  }
})
</script>

<style scoped>
.input-row {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

input {
  flex-grow: 1;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
}

button {
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  cursor: pointer;
}

.task-list {
  list-style: none;
  padding: 0;
}

.task-list li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  border-bottom: 1px solid #eee;
}

.task-list li.done span {
  text-decoration: line-through;
  opacity: 0.6;
}

.delete {
  background: #E20A03;
  color: white;
  border: none;
  border-radius: 4px;
  padding: 0.2rem 0.5rem;
  cursor: pointer;
}

.delete:hover {
  background: #c5110b;
}

.editing .edit-input {
  flex-grow: 1;
  padding: 0.5rem;
  border: 1px solid #333;
  border-radius: 6px;
  font-size: 1rem;
}

.fav {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: #f6c90e;
}

.fav:hover {
  transform: scale(1.2);
}

.search-input {
  width: 95%;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  margin-bottom: 1rem;
}

.filters {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.filters button {
  padding: 0.3rem 0.8rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  cursor: pointer;
  background: #f0f0f0;
}

.filters button.active {
  background: #333;
  color: #fff;
  border-color: #333;
}
</style>
