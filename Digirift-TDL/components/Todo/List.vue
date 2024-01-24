<template>
  <v-card class="d-flex flex-column card-div w-100">
    <TodoActionButtons
      :totalTasks="taskList.length"
      :totalDoneTasks="getTotalDoneTasks()"
      @removeDoneTasks="removeDoneTasks()"
    />
    <div v-for="(item, index) in taskList" class="w-100 justify-center px-5">
      <TodoCard
        :item="item"
        class="w-100 todo-card"
        @setTaskDone="setTaskDone(index)"
      />
    </div>
    <v-row class="align-end">
      <v-col>
        <div class="textfield-div bg-grey-lighten-3 pt-5">
          <v-text-field
            v-model="taskInput"
            label="New task"
            variant="outlined"
            class="px-5 pt-0 h-30 align-end textfield text-primary"
            rounded="xl"
            color="primary"
          >
            <template v-slot:append-inner>
              <v-icon
                color="primary"
                icon="mdi-plus-circle"
                @click="addNewTask()"
              />
            </template>
          </v-text-field>
        </div>
      </v-col>
    </v-row>
  </v-card>
</template>
<script setup>
import { ref, computed } from "vue";
import { useTodo } from "@/composables/useTodo.js";

const { tasks, addTask, setDoneStatus, setTaskList } = useTodo();
const taskInput = ref("");

const taskList = computed(() => {
  return tasks;
});
const addNewTask = () => {
  let data = {
    id: Math.random().toString(16).slice(2),
    name: taskInput.value,
    status: {
      done: false,
    },
  };
  addTask(data);
  taskInput.value = "";
};
const setTaskDone = (index) => {
  setDoneStatus(index);
};
const getTotalDoneTasks = () => {
  let doneCounter = 0;

  tasks.forEach((task) => {
    if (task.status.done) {
      doneCounter++;
    }
  });
  return doneCounter;
};
const removeDoneTasks = () => {
  let newArr = tasks.filter((value) => value.status.done !== false);
  setTaskList(newArr);
};
</script>
<style lang="scss" scoped>
.card-div {
  box-shadow: none !important;
  max-height: 500px;
}
</style>
