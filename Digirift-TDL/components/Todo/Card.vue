<template>
  <v-card
    border="border-secondary"
    flat
    class="card mt-2 mx-auto d-flex align-center"
    prepend-icon="mdi-checkbox-marked-circle"
  >
    <template v-slot:prepend>
      <v-icon class="ma-0 pa-0" color="success"></v-icon>
    </template>
    <p class="font-weight-bold text-grey-darken-3 pl-0">{{ item.name }}</p>
    <v-icon
      icon="mdi-delete"
      color="error"
      class="trash-icon ml-auto mr-3"
    ></v-icon>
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
<style lang="scss" scoped>
.card {
  border-width: 1px;
  .trash-icon {
    display: none;
  }
  &:hover {
    .trash-icon {
      display: block;
    }
  }
}
::v-deep .v-card-item__prepend {
  padding: 0 !important;
}
</style>
