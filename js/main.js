const openModalBtn = document.getElementById('openModalBtn');
const addModal = document.getElementById('addModal');
const addTaskBtn = document.getElementById('addTaskBtn');
const cancelBtn = document.getElementById('cancelBtn');
const taskNameInput = document.getElementById('taskName');
const taskPrioritySelect = document.getElementById('taskPriority');
const pendingTasks = document.getElementById('pending-tasks');
const completedTasks = document.getElementById('completed-tasks');
const pendingCount = document.getElementById('pending-count');
const completedCount = document.getElementById('completed-count');

// Abrir modal
openModalBtn.addEventListener('click', () => {
    addModal.style.display = 'block';
});

// Cerrar modal
cancelBtn.addEventListener('click', closeModal);

function closeModal() {
    addModal.style.display = 'none';
    taskNameInput.value = '';
    taskPrioritySelect.value = 'Alta';
}

// Agregar tarea
addTaskBtn.addEventListener('click', () => {
    const name = taskNameInput.value.trim();
    const priority = taskPrioritySelect.value;

    if (!name) {
        alert('Por favor, ingresa el nombre de la tarea.');
        return;
    }

    const taskItem = document.createElement('div');
    taskItem.className = `task-item ${priority}`;
    taskItem.innerHTML = `<strong>${name}</strong> <span>(${priority})</span>`;

    taskItem.addEventListener('click', () => toggleTask(taskItem));

    pendingTasks.appendChild(taskItem);
    updateCounts();
    closeModal();
});

// Cambiar estados
function toggleTask(task) {
    if (task.parentElement.id === 'pending-tasks') {
        completedTasks.appendChild(task);
        task.classList.add("realizada");
    } else {
        pendingTasks.appendChild(task);
        task.classList.remove("realizada");
    }
    updateCounts();
}

// Contadores
function updateCounts() {
    pendingCount.textContent = pendingTasks.children.length;
    completedCount.textContent = completedTasks.children.length;
}

// Cerrar modal clic afuera
window.addEventListener('click', (e) => {
    if (e.target == addModal) closeModal();
});

