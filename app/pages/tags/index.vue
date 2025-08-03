<template>
  <h1>Trash</h1>
</template>

<script lang="ts" setup>
import { useNotesStore } from "~/stores/notes";

const notesStore = useNotesStore();
const router = useRouter();
</script>
