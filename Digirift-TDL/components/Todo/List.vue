<template>
  <v-card class="d-flex flex-column card-div w-100">
    <TodoActionButtons />
    <div v-for="item in data" class="w-100 justify-center px-5">
      <TodoCard :item="item" class="w-100 todo-card" />
    </div>
    <div class="textfield-div bg-grey-lighten-3 pt-3">
      <v-text-field
        label="New task"
        variant="outlined"
        class="px-5 pt-0 h-30 align-end textfield text-primary"
        rounded="xl"
        color="primary"
      >
        <template v-slot:append-inner>
          <v-icon color="primary" icon="mdi-plus-circle" />
        </template>
      </v-text-field>
    </div>
  </v-card>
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
.card-div {
  box-shadow: none !important;
}
.textfield-div {
  margin-top: 235px;
}
</style>
