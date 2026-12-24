(() => {
  const theme = document.querySelector('.theme')
  const root = document.documentElement
  const syncTheme = () => theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'))
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
    syncTheme()
    try { localStorage.setItem('theme', root.dataset.theme) } catch {}
  })
  syncTheme()
  theme.hidden = false

  const archive = document.querySelector('#archive details')
  if (archive && location.hash === '#archive') archive.open = true

  const choices = document.querySelector('.choices')
  if (!choices) return
  const buttons = Array.from(choices.querySelectorAll('button'))
  function select(button) {
    for (const item of buttons) {
      item.setAttribute('aria-pressed', String(item === button))
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button
    }
  }
  for (const button of buttons) button.addEventListener('click', () => select(button))
  select(buttons.find(button => '#' + button.getAttribute('aria-controls') === location.hash) || buttons[0])
  choices.hidden = false

  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close()
    })
  }
  function show(event, dialog) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
    event.preventDefault()
    dialog.showModal()
    return true
  }
  const movie = document.querySelector('.movie')
  const video = movie.querySelector('video')
  document.querySelector('.play').addEventListener('click', event => {
    if (!show(event, movie)) return
    if (!video.src) video.src = event.currentTarget.href
    video.currentTime = 0
    video.play().catch(() => {})
  })
  movie.addEventListener('close', () => video.pause())
  const lightbox = document.querySelector('.lightbox')
  for (const shot of document.querySelectorAll('.shot')) {
    shot.addEventListener('click', event => {
      if (!show(event, lightbox)) return
      const image = shot.querySelector('img').cloneNode()
      image.loading = 'eager'
      lightbox.querySelector('figure').replaceChildren(image)
    })
  }
})()
