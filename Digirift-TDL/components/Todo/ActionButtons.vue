<template>
  <div class="d-flex todo-card-actions bg-grey-lighten-3 align-center w-100 pr-3 py-3 mb-5">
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
    <v-btn rounded="xl" size="small" class="btn bg-primary pr-1 text-none ml-2">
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
</template>
<script setup></script>
<style lang="scss" scoped>
.todo-card-actions {
  height: 60px;
}
.btn {
  .num-div {
    background-color: white;
    width: 20px;
    height: 20px;
    font-weight: 700;
  }
}
</style>
