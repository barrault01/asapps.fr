const dialog = document.querySelector('dialog')
const video = dialog.querySelector('video')
if (dialog.showModal) {
  document.querySelector('.play').addEventListener('click', event => {
    event.preventDefault()
    dialog.showModal()
    video.play().catch(() => {})
  })
  dialog.querySelector('button').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => video.pause())
}
