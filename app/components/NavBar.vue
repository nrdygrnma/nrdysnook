<template>
  <nav class="sidebar-nav">
    <ul class="sidebar-menu">
      <li class="sidebar-menu-item">
        <NuxtLink class="sidebar-menu-link" to="/">
          <NotebookPen :size="16" class="mr-1" />
          <span class="sidebar-menu-item-text">Notes</span>
        </NuxtLink>
      </li>
      <li class="sidebar-menu-item">
        <NuxtLink class="sidebar-menu-link" to="/notebooks">
          <Notebook :size="16" class="mr-1" />
          <span class="sidebar-menu-item-text">Notebooks</span>
        </NuxtLink>
      </li>

      <li class="sidebar-menu-item">
        <NuxtLink class="sidebar-menu-link" to="/tags">
          <Bookmark :size="16" class="mr-1" />
          <span class="sidebar-menu-item-text">Tags</span>
        </NuxtLink>
      </li>

      <li class="sidebar-menu-item">
        <NuxtLink class="sidebar-menu-link" to="/trash">
          <Trash2 :size="16" class="mr-1" />
          <span class="sidebar-menu-item-text">Trash</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" setup>
import { Bookmark, Notebook, NotebookPen, Trash2 } from "lucide-vue-next";
</script>

<style scoped>
.sidebar-nav {
  width: 100%;
}

.sidebar-menu {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-menu-item {
  margin-bottom: 0.2rem;
}

.sidebar-menu-item-text {
  font-size: 0.75rem;
}

.sidebar-menu-link {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  color: inherit;
  text-decoration: none;
  transition: background-color 0.2s;
}

.sidebar-menu-link:hover {
  background-color: #f3f4f6;
}

.sidebar-menu-link.router-link-active {
  background-color: #eff6ff;
  color: #3b82f6;
}

.sidebar-menu-link i {
  margin-right: 0.75rem;
}
</style>
