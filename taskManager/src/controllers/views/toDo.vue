<template>
  <section class="todo">
    <h2>To-Do</h2>
    <ul>
      <li v-for="(todo, index) in todos" :key="index">
        {{ index + 1 }}. {{ todo }}
        <!-- boton para llamar la funcion correspondiente para cambiar de To-do a Doing (de un array al otro) -->
        <!-- importante importar el index en la funcion o sino se moveran las "cajas" de un array a otro pero vacias -->
        <button @click="moveDoing(index)">➡️</button>
      </li>
    </ul>
  </section>
</template>
<script setup>
import { moveDoing, todos} from '../controller.js';
</script>