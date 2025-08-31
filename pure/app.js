const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const count = document.getElementById('todo-count');
const clearBtn = document.getElementById('clear-completed');
const filterBtns = document.querySelectorAll('[data-filter]');

let tasks = [];
let filter = 'all';

form.addEventListener('submit', e => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.push({ id: Date.now(), title, completed: false });
  input.value = '';
  render();
});

function render() {
  list.innerHTML = '';
  let filtered = tasks;
  if (filter === 'active') filtered = tasks.filter(t => !t.completed);
  if (filter === 'completed') filtered = tasks.filter(t => t.completed);
  filtered.forEach(task => {
    const li = document.createElement('li');
    if (task.completed) li.classList.add('completed');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.addEventListener('change', () => {
      task.completed = !task.completed;
      render();
    });
    const span = document.createElement('span');
    span.textContent = task.title;
    const del = document.createElement('button');
    del.textContent = '×';
    del.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      render();
    });
    li.append(checkbox, span, del);
    list.append(li);
  });
  count.textContent = tasks.filter(t => !t.completed).length + ' itens pendentes';
}

clearBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.completed);
  render();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.setAttribute('aria-selected', 'false'));
    btn.setAttribute('aria-selected', 'true');
    filter = btn.dataset.filter;
    render();
  });
});

render();
