// Mermaid is large (~1MB+), so it is loaded lazily the first time a document
// actually contains a diagram. The module itself is bundled locally by Vite —
// no CDN.

let mermaidPromise = null

function loadMermaid() {
  if (!mermaidPromise) {
    mermaidPromise = import('mermaid')
  }
  return mermaidPromise
}

/**
 * Render every mermaid placeholder inside `container` to SVG.
 *
 * The container is expected to contain elements of the form:
 *   <div class="mermaid-diagram" data-mermaid>
 *     <pre class="mermaid-source" hidden>…source…</pre>
 *     <div class="mermaid-output"></div>
 *   </div>
 *
 * The source is kept in the DOM (hidden) so this can be called again when the
 * color mode changes, without re-rendering the whole document.
 *
 * @param {HTMLElement} container
 * @param {{ theme?: 'light' | 'dark' }} [options]
 * @returns {Promise<void>}
 */
export async function renderMermaidBlocks(container, { theme = 'light' } = {}) {
  const diagrams = container.querySelectorAll('.mermaid-diagram[data-mermaid]')
  if (diagrams.length === 0) return

  let mermaid
  try {
    mermaid = (await loadMermaid()).default
  } catch {
    for (const diagram of diagrams) failDiagram(diagram, 'Could not load the Mermaid renderer.')
    return
  }

  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'strict',
    theme: theme === 'dark' ? 'dark' : 'default',
    fontFamily: "'Play', system-ui, -apple-system, sans-serif"
  })

  let index = 0
  for (const diagram of diagrams) {
    const sourceEl = diagram.querySelector('.mermaid-source')
    const outputEl = diagram.querySelector('.mermaid-output')
    const code = sourceEl ? sourceEl.textContent : ''
    const id = `mermaid-${Date.now().toString(36)}-${index++}`

    try {
      const { svg } = await mermaid.render(id, code)
      const stage = outputEl.querySelector('.zoomable-stage')
      if (stage) {
        const template = document.createElement('template')
        template.innerHTML = svg
        stage.replaceChildren(template.content)
      } else {
        outputEl.innerHTML = svg
      }
      diagram.classList.add('is-rendered')
      diagram.classList.remove('is-failed')
    } catch (err) {
      failDiagram(diagram, err && err.message ? err.message : 'Invalid diagram.')
    }
  }
}

function failDiagram(diagram, message) {
  diagram.classList.add('is-failed')
  diagram.classList.remove('is-rendered')

  const sourceEl = diagram.querySelector('.mermaid-source')
  if (sourceEl) sourceEl.hidden = false // reveal the source for debugging

  const outputEl = diagram.querySelector('.mermaid-output')
  if (outputEl) {
    outputEl.innerHTML = ''
    const note = document.createElement('div')
    note.className = 'mermaid-error'
    note.textContent = `⚠ ${message}`
    outputEl.appendChild(note)
  }
}
