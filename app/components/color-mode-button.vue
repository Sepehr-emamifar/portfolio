<template>
  <div class="flex space-x-2 items-center">
    <div class="flex text-xs text-gray-500" v-if="showNextModelLabel">
      change to {{ nextMode }}
    </div>
    <button
      @click="toggleMode"
      @mouseenter="showNextModelLabel = true"
      @mouseleave="showNextModelLabel = false"
      class="hover:bg-gray-100 dark:hover:bg-gray-500 px-2 py-1"
    >
      {{ nextModeIcon }}
    </button>
  </div>
</template>

<script setup>
const showNextModelLabel = ref(false);
const colorMode = useColorMode();
const modes = ["system", "dark", "light"];
const modesIcons = {
  system: "☀️",
  dark: "🌑",
  light: "🌓",
};

const nextMode = computed(() => {
  const currentModeIndex = modes.indexOf(colorMode.preference);

  let nextModeIndex = null;
  if (currentModeIndex + 1 === modes.length) {
    nextModeIndex = 0;
  } else {
    nextModeIndex = currentModeIndex + 1;
  }

  return modes[nextModeIndex];
});

const nextModeIcon = computed(() => modesIcons[nextMode.value]);
const toggleMode = () => (colorMode.preference = nextMode.value);
</script>
