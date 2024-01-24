import { ref, reactive } from "vue";

export function useTodo() {
  const tasks = ref([]);

  const addTask = (task) => {
    tasks.value.push(task);
    return tasks.value;
  };

  const removeTask = (taskId) => {
    tasks.value = tasks.value.filter((task) => task.id !== taskId);
  };

  const removeAllTasks = () => {
    tasks.value.splice(0, tasks.value.length);
  };

  const setDoneStatus = (index) => {
    tasks.value[index].status.done = !tasks.value[index].status.done;
  };

  return {
    tasks,
    addTask,
    removeTask,
    removeAllTasks,
    setDoneStatus,
  };
}
