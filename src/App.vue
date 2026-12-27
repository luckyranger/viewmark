<script setup>
import { ref } from 'vue'
import AppNav from './components/AppNav.vue'
import MarkdownView from './components/MarkdownView.vue'
import ThemeToggle from './components/ThemeToggle.vue'

const sidebarOpen = ref(true)
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <button
        type="button"
        class="btn-icon btn-outline theme-secondary"
        aria-label="Toggle navigation"
        :aria-expanded="sidebarOpen"
        @click="sidebarOpen = !sidebarOpen"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            fill-rule="evenodd"
            d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
          />
        </svg>
      </button>

      <a class="app-brand" href="#">
        <svg
          class="app-brand-logo"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 512 512"
          aria-hidden="true"
        >
          <rect width="512" height="512" rx="96" fill="#0d6efd" />
          <g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="46">
            <path d="M120 352 L120 160 L196 336 L272 160 L272 352" />
            <path d="M376 176 L376 304" />
            <path d="M328 256 L376 312 L424 256" />
          </g>
        </svg>
        <span>ViewMark</span>
      </a>

      <div class="app-header-actions">
        <ThemeToggle />
      </div>
    </header>

    <div class="app-body">
      <AppNav :collapsed="!sidebarOpen" />
      <main class="app-content">
        <MarkdownView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.app-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 0 0 auto;
  height: var(--vm-header-height);
  padding: 0 0.875rem;
  background-color: var(--bs-bg-body);
  border-bottom: var(--bs-border-width, 1px) solid var(--bs-border-color);
}

.app-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.125rem;
  color: var(--bs-fg-body);
  text-decoration: none;
  letter-spacing: 0.01em;
}

.app-brand-logo {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 0.375rem;
  flex: 0 0 auto;
}

.app-header-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.app-body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
}

.app-content {
  flex: 1 1 auto;
  min-width: 0;
  overflow: auto;
  background-color: var(--bs-bg-body);
}
</style>
