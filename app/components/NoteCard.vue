<template>
  <Card>
    <template #title>{{ note.title }}</template>
    <template #subtitle>{{ note.updatedAt }}</template>
    <template #content>
      <p class="m-0">
        {{ note.content }}
      </p>
    </template>
  </Card>
</template>

<script lang="ts" setup>
import type { Note } from "~/types";

defineProps<{
  note: Note;
}>();
</script>
