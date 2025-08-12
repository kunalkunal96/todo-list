import './styles.css';

import { loadTodos, saveTodos } from './storage';

// Simple ID helper
const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

// State
let todos = loadTodos();

// Elements
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const clearDoneBtn = document.getElementById('clear-done');

// Render
function render() {
  list.innerHTML = '';
  todos.forEach((t) => {
    const li = document.createElement('li');
    li.dataset.id = t.id;
    if (t.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.done;
    checkbox.title = t.done ? 'Mark as not done' : 'Mark as done';
    checkbox.addEventListener('change', () => toggleTodo(t.id));

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = t.title;

    const meta = document.createElement('small');
    meta.className = 'meta';
    meta.textContent = new Date(t.createdAt).toLocaleString();

    const del = document.createElement('button');
    del.className = 'icon';
    del.setAttribute('aria-label', 'Delete to‑do');
    del.textContent = '🗑️';
    del.addEventListener('click', () => deleteTodo(t.id));

    li.append(checkbox, title, meta, del);
    list.appendChild(li);
  });
}

// Actions
function addTodo(title) {
  const trimmed = title.trim();
  if (!trimmed) return;
  todos.unshift({
    id: uid(),
    title: trimmed,
    done: false,
    createdAt: new Date().toISOString(),
  });
  commit();
}

function toggleTodo(id) {
  const t = todos.find((x) => x.id === id);
  if (!t) return;
  t.done = !t.done;
  commit();
}

function deleteTodo(id) {
  todos = todos.filter((x) => x.id !== id);
  commit();
}

function clearCompleted() {
  const hasCompleted = todos.some((t) => t.done);
  if (!hasCompleted) return;
  todos = todos.filter((t) => !t.done);
  commit();
}

function commit() {
  saveTodos(todos);
  render();
}

// Events
form.addEventListener('submit', (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = '';
  input.focus();
});

clearDoneBtn.addEventListener('click', clearCompleted);

// Initial paint
render();
