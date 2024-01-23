<template>
  <v-card class="d-flex flex-column card-div w-100">
    <div class="d-flex todo-card-actions align-center w-100 pr-3 py-3 mb-5">
      <v-btn
        rounded="xl"
        size="small"
        class="btn bg-primary pr-1 ml-auto text-none"
      >
        Tasks
        <div class="num-div rounded-circle pt-1 text-none text-primary ml-2">
          3
        </div>
      </v-btn>
      <v-btn
        rounded="xl"
        size="small"
        class="btn bg-primary pr-1 text-none ml-2"
      >
        Tasks Done
        <div class="num-div rounded-circle pt-1 text-none text-primary ml-2">
          0
        </div>
      </v-btn>
      <v-btn
        size="small"
        class="btn bg-error text-none ml-2"
        prepend-icon="mdi-delete"
      >
        Tasks Done
      </v-btn>
      <v-btn
        size="small"
        class="btn bg-error text-none ml-2"
        prepend-icon="mdi-delete"
      >
        Tasks
      </v-btn>
    </div>
    <div v-for="item in data" class="w-100 justify-center px-3">
      <TodoCard :item="item" class="w-100 todo-card" />
    </div>
    <v-text-field
      label="New task"
      variant="outlined"
      class="px-3 pt-0 h-30 align-end textfield text-primary"
      rounded="xl"
      color="primary"
      append-inner-icon="mdi-plus-circle"
    ></v-text-field>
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
.todo-card-actions {
  height: 60px;
  background-color: #dcdcf8;
}
.btn {
  .num-div {
    background-color: white;
    width: 20px;
    height: 20px;
    font-weight: 700;
  }
}
.textfield {
  margin-top: 235px;
}
</style>
