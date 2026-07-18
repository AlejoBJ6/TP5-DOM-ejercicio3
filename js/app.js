// Seleccionar los elementos del DOM necesarios
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Función para agregar una tarea a la lista
function agregarTarea() {
  const textoTarea = taskInput.value.trim();
  if (textoTarea === "") {
    alert("Por favor, ingresa una tarea.");
    return;
  }
  const nuevaTarea = document.createElement("li");
  nuevaTarea.className =
    "list-group-item d-flex justify-content-between align-items-center";
  nuevaTarea.textContent = textoTarea;
  // Crear botón de eliminar
  const botonEliminar = document.createElement("button");
  botonEliminar.className = "btn btn-danger btn-sm";
  botonEliminar.textContent = "Eliminar";
  // Asociar evento para borrar la tarea
  botonEliminar.addEventListener("click", () => {
    nuevaTarea.remove();
  });
  // Agregar el botón al elemento de la lista
  nuevaTarea.appendChild(botonEliminar);
  taskList.appendChild(nuevaTarea);
  taskInput.value = "";
}
addTaskBtn.addEventListener("click", agregarTarea);
