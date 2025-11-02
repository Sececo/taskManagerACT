<template>
      <section class="done">
      <h2>Done</h2>
      <ul>
        <!-- iteramos el array dones -->
        <li v-for="(done, index) in dones" :key="index">
          {{ index + 1 }}. {{ done }}
        </li>
      </ul>
    </section>
</template>
<script setup>
import { dones } from '../controller.js';
</script>