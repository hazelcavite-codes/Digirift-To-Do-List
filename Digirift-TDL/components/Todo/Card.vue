<template>
  <v-card class="mx-auto" prepend-icon="mdi-home">
    <template v-slot:title> {{ item.name }} </template>
  </v-card>
</template>
<script setup>
const props = defineProps({
  item: {
    type: Object,
    default: () => {},
  },
});
</script>

<style lang="scss" scoped></style>
