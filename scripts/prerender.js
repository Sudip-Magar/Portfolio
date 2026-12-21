// Writes the fully rendered page into dist/index.html, so search engines and
// link previews (LinkedIn, WhatsApp, Facebook) see real content without running JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const templatePath = `${root}dist/index.html`
const serverEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href

const { render } = await import(serverEntry)
const template = await readFile(templatePath, 'utf8')
const marker = '<div id="root"></div>'

if (!template.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)

await writeFile(templatePath, template.replace(marker, `<div id="root">${render()}</div>`))
await rm(`${root}dist-ssr`, { recursive: true, force: true })
console.log('prerender: wrote static HTML into dist/index.html')
