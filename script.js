const taskForm = document.getElementById('task-form');
const taskTitle = document.getElementById('task-title');
const taskDate = document.getElementById('task-date');
const taskTime = document.getElementById('task-time');
const taskList = document.getElementById('task-list');
const timeline = document.getElementById('timeline');
const reminder = document.getElementById('reminder');

function getTasks() {
  return JSON.parse(localStorage.getItem('studyTasks') || '[]');
}

function saveTasks(tasks) {
  localStorage.setItem('studyTasks', JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = getTasks();
  taskList.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.className = task.completed ? 'completed' : '';
    li.innerHTML = `
      <span>${task.title} <small>(${task.date} ${task.time})</small></span>
      <div>
        <button onclick="toggleComplete(${idx})">${task.completed ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTask(${idx})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });
  renderTimeline(tasks);
  checkReminders(tasks);
}

function renderTimeline(tasks) {
  timeline.innerHTML = '';
  if (!tasks.length) return;
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = Math.round((completed / total) * 100);
  const bar = document.createElement('div');
  bar.className = 'timeline-bar';
  bar.style.width = percent + '%';
  timeline.appendChild(bar);
  timeline.appendChild(document.createTextNode(`Progress: ${percent}%`));
}

function checkReminders(tasks) {
  const now = new Date();
  const soon = tasks.find(t => !t.completed && new Date(`${t.date}T${t.time}`) - now < 3600000 && new Date(`${t.date}T${t.time}`) - now > 0);
  if (soon) {
    reminder.textContent = `Upcoming: "${soon.title}" at ${soon.time}`;
  } else {
    reminder.textContent = '';
  }
}

window.toggleComplete = function(idx) {
  const tasks = getTasks();
  tasks[idx].completed = !tasks[idx].completed;
  saveTasks(tasks);
  renderTasks();
};

window.deleteTask = function(idx) {
  const tasks = getTasks();
  tasks.splice(idx, 1);
  saveTasks(tasks);
  renderTasks();
};

taskForm.onsubmit = function(e) {
  e.preventDefault();
  const tasks = getTasks();
  tasks.push({
    title: taskTitle.value,
    date: taskDate.value,
    time: taskTime.value,
    completed: false
  });
  saveTasks(tasks);
  renderTasks();
  taskForm.reset();
};

document.addEventListener('DOMContentLoaded', renderTasks);
