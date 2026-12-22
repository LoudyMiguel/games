// Terrain, plant meshes and sounds are ordinary files next to the page.
// Every finished download moves the loading bar.
let done = 0
export function arrived(url) {
  done += Number(url.split('?b=')[1]) || 0
  const bar = document.querySelector('.loader em'),
    share = Math.min(1, done / (window.gameBytes || 2.2e7))
  if (bar) bar.style.width = 2 + share * 58 + '%'
}
export async function assetBytes(url) {
  for (let turn = 0; ; turn++) {
    try {
      const reply = await fetch(url)
      if (!reply.ok) throw new Error(reply.status + ' ' + url)
      const bytes = new Uint8Array(await reply.arrayBuffer())
      arrived(url)
      return bytes
    } catch (e) {
      // Phones drop a request now and then. Try again before giving up.
      if (turn > 2) throw e
      await new Promise((r) => setTimeout(r, 600 * (turn + 1)))
    }
  }
}
