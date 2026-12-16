import emailjs from "@emailjs/browser";

const formulaire = document.querySelector("#formulaire-contact");

if (formulaire) {
  emailjs.init({ publicKey: "zd2gfTVzWbjzql6Mo" });

  const SERVICE_ID = "service_avy9fsg";
  const TEMPLATE_ID = "template_1wuzb0n";

  const bouton = formulaire.querySelector("button[type='submit']");
  const boing = document.querySelector("#boing");
  const retour = document.querySelector("#retour-envoi");

  bouton.addEventListener("click", () => {
    if (boing) boing.play();
  });

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    bouton.disabled = true;

    const templateParams = {
      name: formulaire.name.value,
      email: formulaire.email.value,
      title: formulaire.title.value,
      message: formulaire.message.value,
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        retour.className = "alert alert-success";
        retour.textContent = "Ton message a bien été envoyé !";
        formulaire.reset();
        bouton.disabled = false;
      })
      .catch(() => {
        retour.className = "alert alert-error";
        retour.textContent =
          "Une erreur s'est produite. Ton message n'a pas pu être envoyé.";
        bouton.disabled = false;
      });
  });
}
