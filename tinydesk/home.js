const film = document.querySelector('.film')
const player = film.querySelector('video')

if (film.showModal) {
  document.getElementById('watch').addEventListener('click', event => {
    event.preventDefault()
    film.showModal()
    player.play().catch(() => {})
  })
  film.querySelector('button').addEventListener('click', () => film.close())
  film.addEventListener('close', () => player.pause())
  film.addEventListener('click', event => {
    if (event.target === film) film.close()
  })
}
