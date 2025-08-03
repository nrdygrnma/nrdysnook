<template>
  <div class="min-h-screen flex flex-col">
    <div class="flex flex-1 overflow-hidden">
      <div class="sidebar">
        <div class="sidebar-content">
          <div class="sidebar-header">
            <h1 class="sidebar-title">NrdySnook</h1>
          </div>
          <NavBar class="sidebar-nav" />

          <div class="sidebar-spacer"></div>

          <div class="sidebar-footer">
            <Button icon="pi pi-cog" label="Settings" size="small" />
          </div>
        </div>
      </div>

      <div class="main-content">
        <div class="header">
          <div class="search-container">
            <div class="search-input-wrapper">
              <IconField>
                <InputIcon class="pi pi-search" />
                <InputText
                  v-model="searchQuery"
                  class="search-input"
                  placeholder="Search notes..."
                  size="small"
                  type="text"
                  @keyup.enter="performSearch"
                />
              </IconField>
            </div>
          </div>

          <div class="header-actions bottom-0">
            <Button icon="pi pi-moon" size="small" />
          </div>
        </div>

        <div class="page-content">
          <slot />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import NavBar from "~/components/NavBar.vue";
import { useNotesStore } from "~/stores/notes";
import { useRouter } from "vue-router";

const router = useRouter();
const notesStore = useNotesStore();

const searchQuery = ref("");

const createNewNote = () => {
  const id = notesStore.addNote();
  router.push(`/notes/${id}`);
};
const performSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/search?q=${encodeURIComponent(searchQuery.value.trim())}`);
  }
};
</script>

<style scoped>
.sidebar {
  width: 250px;
  height: 100vh;
  background-color: white;
  border-right: 1px solid #e5e7eb;
  flex-shrink: 0;
}

.sidebar-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1rem;
}

.sidebar-header {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
  padding: 0.5rem;
}

.sidebar-title {
  font-size: 1.25rem;
  font-weight: bold;
}

.sidebar-nav {
  width: 100%;
}

.sidebar-action {
  margin-top: 1rem;
  padding: 0.5rem;
}

.sidebar-spacer {
  flex-grow: 1;
}

.sidebar-footer {
  padding: 0.5rem;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid #e5e7eb; /* Tailwind gray-200 */
}

.search-container {
  flex: 1;
}

.search-input-wrapper {
  position: relative;
  max-width: 20rem;
}

.search-icon {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
}

.search-input {
  width: 100%;
  padding: 0.25rem 0.5rem 0.25rem 1.25rem;
  border: 1px solid #e5e7eb;
  border-radius: 0;
  outline: none;
  transition: border-color 0.2s;
}

.search-input:focus {
  border-color: #3b82f6;
}

.header-actions {
  display: flex;
  align-items: center;
}

.dark-mode-btn {
  background-color: transparent;
  border: none;
  border-radius: 9999px;
  padding: 0.5rem;
  transition: background-color 0.2s;
}

.dark-mode-btn:hover {
  background-color: #f3f4f6; /* Tailwind gray-100 */
}

.page-content {
  flex: 1;
  overflow: auto;
  padding: 1rem;
}
</style>
