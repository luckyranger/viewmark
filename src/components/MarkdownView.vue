<template>
  <section class="markdown-view">
    <div class="markdown-empty">
      <svg
        class="markdown-empty-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M14.85 3.5v.501l-6.25 7.501a.5.5 0 0 1-.76 0L1.5 4V3.5h13.35zM0 4.5a1.5 1.5 0 0 1 1.5-1.5h13A1.5 1.5 0 0 1 16 4.5v7a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 11.5v-7z"
        />
      </svg>
      <h2 class="markdown-empty-title">Markdown preview</h2>
      <p class="markdown-empty-text">
        Markdown rendering will be added here in a future step.
      </p>
    </div>
  </section>
</template>

<style scoped>
.markdown-view {
  height: 100%;
  padding: 1.5rem;
}

.markdown-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  gap: 0.5rem;
}

.markdown-empty-icon {
  width: 3rem;
  height: 3rem;
  color: var(--bs-fg-3);
}

.markdown-empty-title {
  margin: 0.25rem 0 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--bs-fg-body);
}

.markdown-empty-text {
  margin: 0;
  max-width: 30rem;
  color: var(--bs-fg-2);
}
</style>
