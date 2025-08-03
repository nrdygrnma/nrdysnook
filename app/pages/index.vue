<template>
  <div class="space-y-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">All Notes</h1>
      <div class="flex gap-2">
        <div class="view-toggle">
          <Button
            :class="{ active: viewMode === 'grid' }"
            aria-label="Grid view"
            class="view-toggle-btn"
            icon="pi pi-th-large"
            size="small"
            @click="viewMode = 'grid'"
          />
          <Button
            :class="{ active: viewMode === 'list' }"
            aria-label="List view"
            class="view-toggle-btn"
            icon="pi pi-list"
            size="small"
            @click="viewMode = 'list'"
          />
        </div>

        <div class="sort-dropdown">
          <Select
            v-model="sortBy"
            :options="sortOptions"
            class="sort-select w-full md:w-56"
            optionLabel="label"
            placeholder="Select sort criteria"
            size="small"
          />
        </div>

        <Button
          class="new-note-btn"
          icon="pi pi-plus"
          label="New Note"
          size="small"
          @click="createNewNote"
        />
      </div>
    </div>

    <div
      v-if="sortedNotes.length === 0"
      class="flex flex-row items-center justify-center gap-2 py-12"
    >
      <h3 class="text-xs font-medium text-gray-500">No notes yet...</h3>
    </div>

    <div
      v-else-if="viewMode === 'grid'"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
    >
      <NoteCard
        v-for="note in sortedNotes"
        :key="note.id"
        :note="note"
      />
    </div>

    <div v-else class="space-y-2">CARDS LIST</div>
  </div>
</template>

<script lang="ts" setup>
import { useNotesStore } from "~/stores/notes";

const notesStore = useNotesStore();
const router = useRouter();
const sortOptions = ref([
  { label: "Date Updated", value: "updated", direction: "desc" },
  { label: "Date Created", value: "created", direction: "desc" },
  { label: "Title", value: "title", direction: "asc" },
]);
const sortBy = ref(sortOptions.value[0]);
const viewMode = ref("grid");

const sortedNotes = computed(() => {
  const notes = [...notesStore.notes];

  switch (sortBy.value!.value) {
    case "updated":
      return notes.sort((a, b) =>
        sortBy.value!.direction === "desc"
          ? b.updatedAt - a.updatedAt
          : a.updatedAt - b.updatedAt,
      );
    case "created":
      return notes.sort((a, b) =>
        sortBy.value!.direction === "desc"
          ? b.createdAt - a.createdAt
          : a.createdAt - b.createdAt,
      );
    case "title":
      return notes.sort((a, b) => {
        const titleA = (a.title || "Untitled").toLowerCase();
        const titleB = (b.title || "Untitled").toLowerCase();
        return sortBy.value!.direction === "desc"
          ? titleB.localeCompare(titleA)
          : titleA.localeCompare(titleB);
      });
    default:
      return notes;
  }
});

const createNewNote = () => {
  const id = notesStore.addNote();
  router.push(`/notes/${id}`);
};
</script>

<style scoped>
.view-toggle {
  display: flex;
}

.view-toggle-btn {
  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #b2b6c0;
  transition: background-color 0.2s;
  border: none;
}

.view-toggle-btn:hover {
  background-color: #a5a6ad;
  border: none;
}

.view-toggle-btn.active {
  background-color: #3b82f6;
  color: #ffffff;
}

.sort-dropdown {
  position: relative;
}

.sort-select {
  width: 10rem;
  border-radius: 0;
  background-color: white;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%236b7280'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.5rem center;
  background-size: 1.5em 1.5em;
}
</style>
