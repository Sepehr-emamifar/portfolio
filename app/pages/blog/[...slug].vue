<script lang="ts" setup>
const route = useRoute();
const { data: page } = await useAsyncData(route.path, () => {
  return queryCollection("content").path(route.path).first();
});
const home = await queryCollection("content").path("/").first();
</script>

<template>
  <ClientOnly fallback-tag="div">
    <article class="prose dark:prose-invert">
      <ContentRenderer v-if="page" :value="page" />
    </article>
  </ClientOnly>
</template>
