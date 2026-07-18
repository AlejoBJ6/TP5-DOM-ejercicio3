// Seleccionar los elementos del DOM necesarios
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Función para agregar una tarea a la lista
function agregarTarea() {
    const textoTarea = taskInput.value.trim();
    if (textoTarea === '') {
        alert('Por favor, ingresa una tarea.');
        return;
    }
    const nuevaTarea = document.createElement('li');
    nuevaTarea.className = 'list-group-item';
    nuevaTarea.textContent = textoTarea;
    taskList.appendChild(nuevaTarea);
    taskInput.value = '';
}
addTaskBtn.addEventListener('click', agregarTarea);
