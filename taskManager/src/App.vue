<script setup>
import ToDo from './controllers/views/toDo.vue';
import Doing from './controllers/views/doing.vue';
import Done from './controllers/views/done.vue';
import { total} from './controllers/controller';
import { addTodo } from './controllers/controller';
import { newTodo } from './controllers/controller'
</script>

<template>
    <div class="container">
    <h1>Gestor de Tareas</h1>
    <input
      v-model="newTodo"
      placeholder="Ingresa el nombre de la tarea"
      @keyup.enter="addTodo" minlength='1' maxlength='35'
    />
    <button @click="addTodo">Agregar</button>
  </div>
  <hr />
  <!-- contenido que se muestra si el total de tareas (todo+doing+done>0)
  esta suma es para que al cambiar de arrays los task no tome el valor de 0 y el template
  desaparezca aun teniendo tareas-->
  <div class="main" v-if="total > 0">
    <ToDo/>
    <Doing/>
    <Done/>
    <!-- section con display flex para un estilo tipo trello -->
    <!-- total de tareas, usando el atributo position para que no afecte los otros elementos -->
    <p class="main-p">Total de Tareas: {{ total }}</p>
  </div>
    <!-- div si no hay tareas agregadas -->
  <div v-else>
    <p>No hay Tareas Registradas 🥳</p>
  </div>
</template>

<style>
.container {
  max-width: 100vh;
  margin: 50px auto;
  margin-bottom: 20px;
  font-family: sans-serif;
  color: black;
}


.main {
  display: flex;
  justify-content: space-evenly;
  position: relative;
}
.main-p {
  position: absolute;
  bottom: -30px;
  margin-top: 20px;
  font-weight: bold;
}
.main h2 {
  text-align: center;
  margin: 10px 15px;
}

section {
  min-width: 150px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

input {
  padding: 8px;
  width: 80%;
}

button {
  cursor: pointer;
  margin-left: 10px;
  padding: 8px 12px;
  border: none;
  border-radius: 4px;
  background-color: #cb96ea;
}

ul {
  list-style: none;
  padding: 0;
  width: 95%;
}

li {

  display: flex;
  justify-content: space-evenly;
  align-items: center;
  padding: 6px;
  margin-bottom: 10px;

  background-color: #6b4f8a;
  color: white;
  border-radius: 4px;
  font-size: 8px;
}

li button {
  cursor: pointer;
  background-color: transparent;
  border-style: none;
  padding: 0;
  margin: 0;
  font-size: 5vh;
}

</style>