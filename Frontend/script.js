const API_URL = 'http://localhost:5000/api/tasks';

async function fetchTasks() {
  const res = await fetch(API_URL);
  const tasks = await res.json();

  const list = document.getElementById('taskList');
  list.innerHTML = '';
  tasks.forEach(task => {
    list.innerHTML += `
      <li>
        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask('${task._id}', ${!task.completed})">
        ${task.title}
        <button onclick="deleteTask('${task._id}')"></button>
      </li>`;
  });
}

async function addTask() {
  const input = document.getElementById('taskInput');
  const title = input.value.trim();
  if (!title) return alert("Task cannot be empty!");

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title })
  });
  input.value = '';
  fetchTasks();
}

async function toggleTask(id, completed) {
  await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed })
  });
  fetchTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchTasks();
}

fetchTasks();
