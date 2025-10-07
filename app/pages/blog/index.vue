<template>
  <div class="">all blog posts!</div>
  <button @click="layoutdisplayer">Layout</button>
</template>
<script setup>
const layoutdisplayer = function () {
  setPageLayout("default");
};
definePageMeta({
  layout: false,
});
</script>
