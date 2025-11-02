import { ref } from 'vue';
// modelo: variables reactivas
// crear arrays para las tareas
// modelo: variables reactivas
export const newTodo = ref('');
export const todos = ref([
  'Comprar ingredientes para la cena',
  'Llamar al electricista',
  'Hacer ejercicio',
  'Leer un capítulo del libro',
  'Planificar el viaje de fin de semana'
]);

// crear variable para el total de tareas
export const total = ref(0);
// viewModel: logica del componente
export function addTodo() {
  const name = newTodo.value.trim();
  if (name !== '') {
    todos.value.push(name);
    console.log(name);
    console.log(todos.value);
    newTodo.value = '';
  }
  totalTasks();
  // actualizamos el total de tareas
};



// funcion para calcular el total de tareas
export function totalTasks() {
  total.value = todos.value.length + doings.value.length + dones.value.length;
}
export const doings = ref([]);
export const dones = ref([]);
// crear variable para el total de tareas



// const list = (arr) => {
//   arr.value.forEach((task, index) => {

//     console.log(`${index + 1}. ${task}`);
//   });
// }

// funciones para mover tareas entre listas
export function moveDoing (index) {
  const task = todos.value[index];
  // agregamos la tarea al array doings (array destino)
  doings.value.push(task);
  // eliminamos la tarea del array todos (array origen)
  todos.value.splice(index, 1);
  // actualizamos el total de tareas
  totalTasks();
};

export function moveDone (index) {
  const task = doings.value[index];
  // agregamos la tarea al array dones (array destino)
  dones.value.push(task);
  // eliminamos la tarea del array doings (array origen)
  doings.value.splice(index, 1);
  // actualizamos el total de tareas
  totalTasks();
};
document.addEventListener('DOMContentLoaded', () => {
  totalTasks();
  console.log('DOM cargado y listo')
})
