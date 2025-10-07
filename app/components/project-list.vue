<template>
  <div>
    <p class="mb-10">projectLists:</p>
    <section v-if="error">error happend</section>
    <section v-else-if="pending">Loading...</section>
    <section v-else>
      <ul class="grid grid-cols-1 gap-4">
        <li
          v-for="repo in repository"
          :key="repo.id"
          class="border border-gray-200 rounded-sm p-4 hover:bg-gray-100 font-mono dark:hover:bg-gray-800"
        >
          <a :href="repo.html_url" target="_blank">
            <div class="flex items-center justify-between text-sm">
              <div class="font-semibold">{{ repo.name }}</div>
              <div>{{ repo.stargazers_count }}⭐</div>
            </div>
            <p class="text-sm text-gray-500 dark:text-white">
              {{ repo.description }}
            </p>
          </a>
        </li>
      </ul>
    </section>
  </div>
</template>
<script setup>
const { data, error, pending } = await useFetch(
  "https://api.github.com/users/piotr-jura-udemy/repos",
  { server: false }
);
const repository = computed(() =>
  data.value
    ?.filter((repo) => repo.description)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
);
</script>
