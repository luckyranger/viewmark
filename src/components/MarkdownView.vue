<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { renderMarkdown } from '../lib/markdown'
import { renderMermaidBlocks } from '../lib/mermaid'
import { enableZoom } from '../lib/zoom'
import { useTheme } from '../composables/useTheme'

const { theme } = useTheme()

const fileInput = ref(null)
const contentRef = ref(null)

const fileName = ref('')
const rawSource = ref('')
const isDragging = ref(false)
const error = ref('')

const hasDocument = computed(() => rawSource.value !== '')

const renderedHtml = computed(() => {
  if (!rawSource.value) return ''
  try {
    return renderMarkdown(rawSource.value)
  } catch (err) {
    error.value = err && err.message ? err.message : String(err)
    return ''
  }
})

// After markdown HTML reaches the DOM, render any mermaid diagrams.
async function renderDiagrams() {
  await nextTick()
  if (contentRef.value) {
    await renderMermaidBlocks(contentRef.value, { theme: theme.value })
    enableZoom(contentRef.value)
  }
}

watch(renderedHtml, renderDiagrams)
watch(theme, renderDiagrams) // re-render diagrams when the color mode changes

function openFilePicker() {
  fileInput.value?.click()
}

async function handleFileChange(event) {
  const file = event.target.files && event.target.files[0]
  if (file) await loadFile(file)
  event.target.value = '' // allow selecting the same file again
}

async function loadFile(file) {
  error.value = ''
  try {
    const text = await file.text()
    rawSource.value = text
    fileName.value = file.name
  } catch {
    error.value = 'Could not read the selected file.'
  }
}

function clearDocument() {
  rawSource.value = ''
  fileName.value = ''
  error.value = ''
}

function onDragOver(event) {
  event.preventDefault()
  isDragging.value = true
}

function onDragLeave(event) {
  event.preventDefault()
  isDragging.value = false
}

async function onDrop(event) {
  event.preventDefault()
  isDragging.value = false
  const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0]
  if (file) await loadFile(file)
}
</script>

<template>
  <section class="markdown-view">
    <input
      ref="fileInput"
      type="file"
      class="markdown-file-input"
      accept=".md,.markdown,text/markdown,text/plain"
      hidden
      @change="handleFileChange"
    />

    <!-- Toolbar (visible once a document is loaded) -->
    <div v-if="hasDocument" class="markdown-toolbar">
      <div class="markdown-filename">
        <svg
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
        <span class="markdown-filename-text">{{ fileName }}</span>
      </div>

      <div class="markdown-toolbar-actions">
        <button type="button" class="btn-outline theme-secondary btn-sm" @click="openFilePicker">
          Open…
        </button>
        <button type="button" class="btn-outline theme-secondary btn-sm" @click="clearDocument">
          Close
        </button>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-if="!hasDocument"
      class="markdown-empty"
      :class="{ 'is-dragging': isDragging }"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
      @drop="onDrop"
    >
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
      <h2 class="markdown-empty-title">Open a Markdown file</h2>
      <p class="markdown-empty-text">Select a <code>.md</code> file, or drag and drop one here.</p>
      <button type="button" class="btn-solid theme-primary" @click="openFilePicker">
        Choose file
      </button>
    </div>

    <!-- Rendered content -->
    <div
      v-else
      class="markdown-scroll"
      @dragover="onDragOver"
      @dragleave="onDragLeave"
      @drop="onDrop"
    >
      <article ref="contentRef" class="markdown-body" v-html="renderedHtml"></article>

      <div v-if="error" class="markdown-error-banner" role="alert">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
          />
        </svg>
        <span>{{ error }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.markdown-view {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* Toolbar */
.markdown-toolbar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex: 0 0 auto;
  padding: 0.5rem 0.875rem;
  border-bottom: var(--bs-border-width, 1px) solid var(--bs-border-color);
  background-color: var(--bs-bg-1, var(--bs-bg-body));
}

.markdown-filename {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-width: 0;
  color: var(--bs-fg-2);
}

.markdown-filename-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.markdown-toolbar-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-left: auto;
}

/* Empty state */
.markdown-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1 1 auto;
  gap: 0.5rem;
  text-align: center;
  padding: 2rem;
  outline: 2px dashed transparent;
  outline-offset: -0.75rem;
  border-radius: 0.5rem;
  transition: outline-color 0.15s ease, background-color 0.15s ease;
}

.markdown-empty.is-dragging {
  outline-color: var(--bs-link-color, #0969da);
  background-color: var(--bs-bg-1, var(--bs-bg-body));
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
  margin: 0 0 0.5rem;
  max-width: 30rem;
  color: var(--bs-fg-2);
}

.markdown-empty-text code {
  padding: 0.15em 0.35em;
  border-radius: 0.25rem;
  background-color: var(--bs-bg-2);
}

/* Scrollable content region */
.markdown-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}

.markdown-error-banner {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem;
  padding: 0.625rem 0.875rem;
  border: 1px solid light-dark(#f1b0b7, #7d1a1a);
  border-radius: 0.375rem;
  background-color: light-dark(#fef1f2, #2b0f0f);
  color: light-dark(#b91c1c, #f87171);
}
</style>
