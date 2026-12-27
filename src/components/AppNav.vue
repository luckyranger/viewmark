<script setup>
import { ref } from 'vue'

defineProps({
  collapsed: { type: Boolean, default: false }
})

const items = [
  { id: 'home', label: 'Home' },
  { id: 'getting-started', label: 'Getting started' },
  { id: 'components', label: 'Components' },
  { id: 'reference', label: 'Reference' },
  { id: 'about', label: 'About' }
]

const activeId = ref('home')
</script>

<template>
  <aside class="app-nav" :class="{ 'is-collapsed': collapsed }" aria-label="Primary navigation">
    <div class="app-nav-inner">
      <nav class="p-2">
        <div class="app-nav-title px-2 pt-2 pb-1">Navigation</div>
        <ul class="nav flex-column gap-1">
          <li v-for="item in items" :key="item.id" class="nav-item">
            <button
              type="button"
              class="nav-link w-100"
              :class="{ active: activeId === item.id }"
              :aria-current="activeId === item.id ? 'page' : undefined"
              @click="activeId = item.id"
            >
              <svg
                class="app-nav-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path
                  d="M4 1.5A1.5 1.5 0 0 0 2.5 3v10A1.5 1.5 0 0 0 4 14.5h8a1.5 1.5 0 0 0 1.5-1.5V3A1.5 1.5 0 0 0 12 1.5H4zM4 0h8a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3z"
                />
                <path d="M5 4.5h6v1.25H5V4.5zm0 3h6v1.25H5V7.5zm0 3h4v1.25H5V10.5z" />
              </svg>
              <span>{{ item.label }}</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </aside>
</template>

<style scoped>
.app-nav {
  flex: 0 0 auto;
  width: var(--vm-sidebar-width);
  overflow: hidden;
  background-color: var(--bs-bg-1, var(--bs-bg-body));
  border-right: var(--bs-border-width, 1px) solid var(--bs-border-color);
  transition: width 0.2s ease, border-color 0.2s ease;
}

.app-nav.is-collapsed {
  width: 0;
  border-right-width: 0;
}

/* Keep content at a fixed width so it doesn't squish while the pane collapses. */
.app-nav-inner {
  width: var(--vm-sidebar-width);
  height: 100%;
  overflow-y: auto;
}

.app-nav-title {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--bs-fg-3);
}

.app-nav-icon {
  flex: 0 0 auto;
  opacity: 0.7;
}
</style>
