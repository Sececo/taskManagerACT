<template>
      <section class="doing">
      <h2>Doing</h2>
      <ul>
        <!-- iteramos el array doings -->
        <li v-for="(doing, index) in doings" :key="index">
          {{ index + 1 }}. {{ doing }}
          <!-- boton para llamar la funcion correspondiente para cambiar de doing a done -->
          <button @click="moveDone(index)">➡️</button>
        </li>
      </ul>
    </section>
</template>
<script setup>
import { moveDone, doings } from '../controller.js';
</script>