<script setup lang="ts">
import { useAntdTheme } from '~/composables/useAntdTheme';

// Get dark mode state
// const { isDark } = useDarkMode();

// Get current theme (returns static lightAntdTheme or darkAntdTheme)
// No computed overhead - simple boolean check returns pre-defined object
const currentTheme = useAntdTheme();

// This ensures clean transition between themes
// const themeKey = computed(() => (isDark.value ? 'dark' : 'light'));
</script>

<template>
  <a-extract-style>
    <a-config-provider :theme="currentTheme">
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </a-config-provider>
  </a-extract-style>
</template>

<style scoped lang="scss"></style>
