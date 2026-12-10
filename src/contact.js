import emailjs from '@emailjs/browser'

const formulaire = document.querySelector('#formulaire-contact')

if (formulaire) {
  emailjs.init({ publicKey: 'zd2gfTVzWbjzql6Mo' })

  const SERVICE_ID = 'service_avy9fsg'
  const TEMPLATE_ID = 'VOTRE_TEMPLATE_ID'

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector('#retour-envoi')

  formulaire.addEventListener('submit', (event) => {
    event.preventDefault()
    bouton.disabled = true

    const templateParams = {
      mon_sujet: formulaire.sujet.value,
      mon_message: formulaire.message.value,
      email: formulaire.courriel.value,
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = 'alert alert-success'
        retour.textContent = 'Merci ! Votre message a bien été envoyé.'
        formulaire.reset()

        const boing = document.querySelector('#boing')
        if (boing) {
          boing.currentTime = 0
          boing.play().catch(() => {})
        }
      })
      .catch(() => {
        retour.className = 'alert alert-error'
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}
