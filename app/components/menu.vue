<template>
  <nav class="font-mono">
    <ul class="flex gap-4">
      <li>
        <NuxtLink to="/" class="link">home</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/about" class="link">about</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/projects" class="link">projects</NuxtLink>
      </li>
    </ul>
  </nav>
</template>
<style scoped>
.link {
  @apply hover:bg-gray-200 dark:hover:bg-gray-800;
}
</style>
