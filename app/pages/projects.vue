<template>
  <div>
    <h2 class="text-2xl font-semibold mb-10">projects:</h2>
    <ClientOnly>
      <ProjectList />
    </ClientOnly>
  </div>
</template>
<script setup>
useHead({
  title: "Projects",
});
</script>
