const galerie = document.querySelector('#galerie')

if (galerie) {
  if (!document.querySelector('#galerie-modal')) {
    const modal = document.createElement('dialog')
    modal.id = 'galerie-modal'
    modal.className = 'galerie-modal'
    modal.innerHTML = '<button class="galerie-fermer" type="button" aria-label="Fermer">×</button><button class="galerie-prev" type="button" aria-label="Image précédente">‹</button><img class="galerie-image" alt="" /><button class="galerie-next" type="button" aria-label="Image suivante">›</button>'
    document.body.appendChild(modal)

    const liens = [...galerie.querySelectorAll('a')]
    let index = 0
    const image = modal.querySelector('.galerie-image')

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

    modal.querySelector('.galerie-fermer').addEventListener('click', () => modal.close())
    modal.querySelector('.galerie-prev').addEventListener('click', () => afficher(index - 1))
    modal.querySelector('.galerie-next').addEventListener('click', () => afficher(index + 1))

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
      image.classList.toggle('galerie-image-zoom', zoomed)
    })
  }
}
