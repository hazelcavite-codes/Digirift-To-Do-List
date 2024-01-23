<template>
  <div class="d-flex justify-center">
    <v-card class="d-flex flex-column">
      <div v-for="item in data">
        <TodoCard :item="item" />
      </div>
    </v-card>
  </div>
</template>

<script setup>
const data = reactive([
  {
    id: 0,
    name: "Learn Nuxt 3",
    status: {
      done: false,
    },
  },
  {
    id: 1,
    name: "Learn Vue 3",
    status: {
      done: false,
    },
  },
]);
</script>
<style lang="scss" scoped>
.list {
  background-color: #2bb49a;
  border: 0px;
  box-shadow: none;
  width: 600px;
}
</style>
