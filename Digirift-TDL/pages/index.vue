<template>
  <v-container class="fill-height" fluid>
    <v-row class="flex-column mt-5 justify-center text-center align-center">
      <v-col cols="16" sm="8" md="4">
        <div class="d-flex flex-column col-div">
          <h1>Vue ToDo List</h1>
          <TodoList class="todo-list mt-5" />
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
<style lang="scss" scoped>
.col-div {
  margin-top: 100px !important;
  width: 700px;
}
.todo-list {
  height: 500px;
  background-color: white;
}
</style>
