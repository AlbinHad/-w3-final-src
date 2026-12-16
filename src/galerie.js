import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";

const galerie = document.querySelector("#galerie");

if (galerie) {
  const liens = galerie.querySelectorAll("a");

  liens.forEach((lien) => {
    const miniature = lien.querySelector("img");
    if (miniature) lien.href = miniature.src;
  });

  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie",
    children: "a",
    pswpModule: () => import("photoswipe"),
  });

  lightbox.init();
}
