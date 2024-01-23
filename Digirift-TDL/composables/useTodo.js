import { ref, reactive } from "vue";

export function useTodo() {
  const tasks = reactive([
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

  const addTask = (task) => {
    tasks.push(task);
    return tasks;
  };

  const removeTask = (index) => {
    tasks.splice(index, 1);
  };

  const setDoneStatus = (index) => {
    tasks[index].status.done = !tasks[index].status.done;
  };

  return {
    tasks,
    addTask,
    removeTask,
    setDoneStatus,
  };
}
