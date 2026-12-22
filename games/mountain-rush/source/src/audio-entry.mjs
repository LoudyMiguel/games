// This function also runs before the large public game script downloads.
// Keep the gesture handler synchronous, including while samples are decoding.
export function listenForAudio(host = window) {
  const sound = { ctx: null, muted: false, wake }
  try {
    sound.muted = JSON.parse(host.localStorage.getItem('mountain-rush-1:settings'))?.audio === 0
  } catch {}
  function wake() {
    if (sound.muted || host.document.hidden) return
    try {
      const c = (sound.ctx ??= new host.AudioContext({ latencyHint: 'interactive' }))
      if (c.state === 'suspended' || c.state === 'interrupted') c.resume().catch(() => {})
      if (sound.onContext) sound.onContext(c)
    } catch {
      // Some browsers only allow context creation within an input event.
      // Leave the listener in place for the next interaction.
    }
  }
  // Mouse activation can start on press. Touch activation can require the
  // release, or touchend in WebKit. None of these listeners consumes input.
  for (const name of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
    host.addEventListener(
      name,
      () => {
        if (sound.ctx?.state !== 'running' || sound.onContext) wake()
      },
      { capture: true, passive: true }
    )
  }
  return sound
}
