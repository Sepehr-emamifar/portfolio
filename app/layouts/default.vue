<template>
  <div class="container mx-auto max-w-2xl mt-5">
    <header class="flex justify-between items-center">
      <div class="flex items-center space-x-12">
        <NuxtLink
          class="text-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-800"
          to="/"
          >Sepehr emami</NuxtLink
        >
        <Menu />
      </div>
      <ClientOnly>
        <ColorModeButton />
      </ClientOnly>
    </header>

    <main class="mt-10 p-2">
      <slot />
    </main>
  </div>
</template>
<script setup>
useHead({
  titleTemplate: "%s - Site Title",
  link: [
    {
      rel: "preconnect",
      href: "https://fonts.googleapis.com",
    },
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Roboto&display=swap",
      crossorigin: "",
    },
  ],
});
</script>
<style>
body {
  font-family: "roboto";
}
body {
  @apply bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-100;
}
li {
  @apply dark:hover:bg-gray-800;
}
</style>
