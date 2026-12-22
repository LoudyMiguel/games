// MediaRecorder can create a live WebM segment without a Duration.
// A file exported from that stream then appears to be infinitely long.
// Only edit the streaming layout with Info first and no SeekHead. Copy
// the small header and keep the encoded video/audio in the original Blob.
function field(data, p, id = false) {
  const first = data[p]
  if (!first) throw Error('Incomplete WebM field')
  let n = 1,
    bit = 128
  while (!(first & bit)) {
    n++
    bit >>= 1
  }
  if (p + n > data.length) throw Error('Truncated WebM field')
  let value = id ? first : first & (bit - 1),
    open = value === bit - 1
  for (let i = 1; i < n; i++) {
    value = value * 256 + data[p + i]
    open = open && data[p + i] === 255
  }
  return { value, n, open }
}
function element(data, p) {
  const id = field(data, p, true)
  const pos = p + id.n,
    len = field(data, pos)
  const start = pos + len.n
  return { id: id.value, start, pos, len, end: start + len.value }
}
export async function closeWebM(blob, milliseconds) {
  if (!(milliseconds > 0 && Number.isFinite(milliseconds))) return blob
  try {
    const data = new Uint8Array(await blob.slice(0, 16384).arrayBuffer())
    const header = element(data, 0)
    if (header.id !== 0x1a45dfa3) return blob
    const segment = element(data, header.end)
    if (segment.id !== 0x18538067 || !segment.len.open) return blob
    const info = element(data, segment.start)
    if (info.id !== 0x1549a966 || info.end > data.length) return blob
    let unit = 1000000
    for (let pos = info.start; pos < info.end;) {
      const part = element(data, pos)
      if (part.end > info.end || part.len.open || part.id === 0x4489 || part.id === 0xbf) return blob
      if (part.id === 0x2ad7b1) {
        unit = 0
        for (let j = part.start; j < part.end; j++) unit = unit * 256 + data[j]
      }
      pos = part.end
    }
    const extra = new Uint8Array(11)
    extra.set([0x44, 0x89, 0x88])
    if (!unit) return blob
    new DataView(extra.buffer).setFloat64(3, (milliseconds * 1000000) / unit)
    const n = info.len.n,
      marker = 2 ** (n * 7)
    let size = info.len.value + extra.length
    if (n > 4 || size >= marker - 1) return blob
    size += marker
    for (let i = n - 1; i >= 0; i--) {
      data[info.pos + i] = size % 256
      size = Math.floor(size / 256)
    }
    return new Blob([data.subarray(0, info.end), extra, blob.slice(info.end)], { type: blob.type })
  } catch {
    return blob
  }
}
