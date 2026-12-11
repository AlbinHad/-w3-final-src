const galerie = document.querySelector('#galerie')

if (galerie) {
  if (!document.querySelector('#galerie-modal')) {
    const modal = document.createElement('dialog')
    modal.id = 'galerie-modal'
    modal.className = 'modal fixed inset-0 m-0 h-screen max-h-none w-screen max-w-none bg-black/95 p-6 text-white'
    modal.innerHTML = '<button data-galerie-close class="btn btn-circle fixed right-5 top-5 z-20 text-2xl text-base-content" type="button" aria-label="Fermer">×</button><button data-galerie-prev class="btn btn-circle fixed left-5 top-1/2 z-20 -translate-y-1/2 border-2 border-white/70 bg-black/40 text-3xl text-white" type="button" aria-label="Image précédente">‹</button><img data-galerie-image class="mx-auto h-[88vh] max-h-[900px] w-[90vw] max-w-[1400px] cursor-zoom-in object-contain transition-transform" alt="" /><button data-galerie-next class="btn btn-circle fixed right-5 top-1/2 z-20 -translate-y-1/2 border-2 border-white/70 bg-black/40 text-3xl text-white" type="button" aria-label="Image suivante">›</button>'
    document.body.appendChild(modal)

    const liens = [...galerie.querySelectorAll('a')]
    let index = 0
    const image = modal.querySelector('[data-galerie-image]')

    const afficher = (nouvelIndex) => {
      index = (nouvelIndex + liens.length) % liens.length
      image.src = liens[index].href
      image.alt = liens[index].querySelector('img')?.alt || 'Capture du niveau'
    }

    liens.forEach((lien, position) => {
      lien.addEventListener('click', (event) => {
        event.preventDefault()
        afficher(position)
        modal.showModal()
      })
    })

    modal.querySelector('[data-galerie-close]').addEventListener('click', () => modal.close())
    modal.querySelector('[data-galerie-prev]').addEventListener('click', () => afficher(index - 1))
    modal.querySelector('[data-galerie-next]').addEventListener('click', () => afficher(index + 1))

    modal.addEventListener('click', (event) => {
      if (event.target === modal) modal.close()
    })

    document.addEventListener('keydown', (event) => {
      if (!modal.open) return
      if (event.key === 'ArrowLeft') afficher(index - 1)
      if (event.key === 'ArrowRight') afficher(index + 1)
    })

    let zoomed = false
    image.addEventListener('click', () => {
      zoomed = !zoomed
      image.classList.toggle('scale-125', zoomed)
      image.classList.toggle('cursor-zoom-out', zoomed)
      image.classList.toggle('cursor-zoom-in', !zoomed)
    })
  }
}
