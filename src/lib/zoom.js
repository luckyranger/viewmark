import panzoom from 'panzoom'

// Track live panzoom instances so we can dispose them when their DOM is removed
// (e.g. a new file is loaded, or mermaid diagrams re-render on theme change).
const active = new Set()

const ICON_ZOOM_IN =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z"/></svg>'

const ICON_ZOOM_OUT =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8z"/></svg>'

const ICON_RESET =
  '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3a5 5 0 1 1-4.546 2.914.5.5 0 0 0-.908-.417A6 6 0 1 0 8 2v1zM8 4.466V.534a.25.25 0 0 0-.41-.192L5.23 2.308a.25.25 0 0 0 0 .384l2.36 1.966A.25.25 0 0 0 8 4.466z"/></svg>'

/**
 * Make every image and mermaid diagram inside `container` zoomable/pannable.
 *
 * Idempotent: elements already wrapped in a `.zoomable` figure are skipped, and
 * instances whose DOM was removed are disposed first.
 *
 * Interactions:
 *  - Drag to pan (mouse and touch).
 *  - Pinch to zoom (touch).
 *  - Ctrl/Cmd + mouse wheel to zoom.
 *  - Toolbar buttons: zoom in / zoom out / reset.
 *
 * @param {HTMLElement} container
 */
export function enableZoom(container) {
  // Dispose instances whose stage has been removed from the document.
  for (const pz of [...active]) {
    const owner = pz.getOwner()
    if (!owner || !owner.isConnected) {
      pz.dispose()
      active.delete(pz)
    }
  }

  // Standalone images: a paragraph whose only child is an <img>.
  container.querySelectorAll('.markdown-body p').forEach((p) => {
    if (p.children.length === 1 && p.children[0].tagName === 'IMG') {
      makeZoomable(p)
    }
  })

  // Any other images (e.g. inside a list or blockquote).
  container.querySelectorAll('.markdown-body img').forEach((img) => makeZoomable(img))

  // Mermaid diagrams.
  container.querySelectorAll('.mermaid-output svg').forEach((svg) => makeZoomable(svg))
}

function makeZoomable(target) {
  if (target.closest('.zoomable')) return

  const figure = document.createElement('figure')
  figure.className = 'zoomable'

  const stage = document.createElement('div')
  stage.className = 'zoomable-stage'

  target.parentNode.insertBefore(figure, target)
  figure.appendChild(stage)
  stage.appendChild(target)

  const toolbar = document.createElement('div')
  toolbar.className = 'zoomable-toolbar'
  toolbar.setAttribute('role', 'toolbar')
  toolbar.setAttribute('aria-label', 'Zoom controls')
  figure.appendChild(toolbar)

  // Prevent native image drag so it doesn't fight with panning.
  stage.querySelectorAll('img').forEach((img) => img.setAttribute('draggable', 'false'))

  const pz = panzoom(stage, {
    minZoom: 1,
    maxZoom: 10,
    zoomSpeed: 0.15,
    bounds: true,
    disableKeyboardInteraction: true,
    // Only zoom on ctrl/cmd + wheel so the page keeps scrolling normally.
    beforeWheel: (event) => !(event.ctrlKey || event.metaKey)
  })

  active.add(pz)

  const centerPoint = () => {
    const rect = stage.getBoundingClientRect()
    return { x: rect.width / 2, y: rect.height / 2 }
  }

  const addButton = (label, icon, onClick) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'zoomable-btn'
    button.innerHTML = icon
    button.setAttribute('aria-label', label)
    button.title = label
    button.addEventListener('click', (event) => {
      event.preventDefault()
      event.stopPropagation()
      onClick()
    })
    toolbar.appendChild(button)
  }

  addButton('Zoom in', ICON_ZOOM_IN, () => {
    const { x, y } = centerPoint()
    pz.zoomTo(x, y, 1.25)
  })

  addButton('Zoom out', ICON_ZOOM_OUT, () => {
    const { x, y } = centerPoint()
    pz.zoomTo(x, y, 0.8)
  })

  addButton('Reset zoom', ICON_RESET, () => {
    pz.moveTo(0, 0)
    pz.zoomAbs(0, 0, 1)
  })
}
