import MarkdownIt from 'markdown-it'
import anchor from 'markdown-it-anchor'
import taskLists from 'markdown-it-task-lists'
import texmath from 'markdown-it-texmath'
import hljs from 'highlight.js/lib/common'
import katex from 'katex'
import 'katex/dist/katex.min.css'

/**
 * A single, shared markdown-it instance configured once at startup.
 * Every dependency is bundled locally — no CDN, no network requests.
 */
const md = new MarkdownIt({
  html: false, // escape raw HTML in the source (safe for untrusted files)
  linkify: true, // auto-link bare URLs
  typographer: true, // smart quotes / dashes / ellipses
  breaks: false, // single line breaks stay as spaces (GFM-style soft breaks)
  highlight(code, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return hljs.highlight(code, { language: lang, ignoreIllegals: true }).value
      } catch {
        // Fall through to plain escaped output below.
      }
    }
    return '' // markdown-it escapes the code itself when we return an empty string
  }
})

// Stable, widely-used plugins.
md.use(anchor) // slugified heading ids (for in-page anchors / future TOC)
md.use(taskLists, { enabled: true, label: true, labelAfter: true }) // GFM task lists
md.use(texmath, {
  engine: katex,
  delimiters: 'dollars', // $...$ inline and $$...$$ display math
  katexOptions: { throwOnError: false, output: 'html' }
})

const defaultFence = md.renderer.rules.fence

// Emit mermaid code blocks as placeholder containers. The diagram itself is
// rendered asynchronously in the browser (see lib/mermaid.js), so the source
// stays available for re-rendering when the color mode changes.
md.renderer.rules.fence = (tokens, idx, options, env, self) => {
  const token = tokens[idx]
  const info = token.info ? token.info.trim().toLowerCase() : ''

  if (info === 'mermaid') {
    return (
      '<div class="mermaid-diagram" data-mermaid>' +
      `<pre class="mermaid-source" hidden>${md.utils.escapeHtml(token.content)}</pre>` +
      '<div class="mermaid-output"></div></div>\n'
    )
  }

  return defaultFence(tokens, idx, options, env, self)
}

/**
 * Render a Markdown source string to an HTML string.
 * @param {string} source
 * @returns {string}
 */
export function renderMarkdown(source) {
  return md.render(source)
}
