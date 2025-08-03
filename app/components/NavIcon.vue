<template>
  <component :is="iconName" :size="32" />
</template>

<script lang="ts" setup>
defineProps<{
  iconName: any;
}>();
</script>
