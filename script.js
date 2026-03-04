// =============================================
//  SCRIPT.JS — Interactions du portfolio
//  Limamou Sow — Génie Informatique 1ère Année
// =============================================


/* ================================================
   1. TYPING EFFECT — Animation de frappe
   ================================================
   CONCEPT : setInterval()
   Répète une fonction toutes les X millisecondes.
   On ajoute une lettre à la fois pour simuler
   quelqu'un qui tape au clavier.
   ================================================ */

const textes = [
  "Développeur Web.",
  "Étudiant en Génie Info.",
  "Passionné de code.",
  "Futur ingénieur."
];

let indexTexte    = 0;
let indexLettre   = 0;
let enSuppression = false;

function taper() {
  const cible = document.getElementById("typing-text");
  if (!cible) return;

  const texteCourant = textes[indexTexte];

  if (!enSuppression) {
    cible.textContent = texteCourant.slice(0, indexLettre + 1);
    indexLettre++;
    if (indexLettre === texteCourant.length) {
      setTimeout(() => { enSuppression = true; }, 1500);
    }
  } else {
    cible.textContent = texteCourant.slice(0, indexLettre - 1);
    indexLettre--;
    if (indexLettre === 0) {
      enSuppression = false;
      indexTexte = (indexTexte + 1) % textes.length;
    }
  }
}

setInterval(taper, 100);


/* ================================================
   2. DARK MODE — Mode sombre
   ================================================
   CONCEPT : localStorage
   Sauvegarde des données dans le navigateur.
   Même après fermeture, le mode sombre est mémorisé.

   CONCEPT : classList.toggle()
   Ajoute la classe si absente, la retire si présente.
   ================================================ */

const boutonTheme = document.getElementById("btn-theme");

const themeSauvegarde = localStorage.getItem("theme");
if (themeSauvegarde === "sombre") {
  document.body.classList.add("sombre");
  boutonTheme.textContent = "☀️";
}

boutonTheme.addEventListener("click", () => {
  document.body.classList.toggle("sombre");
  const estSombre = document.body.classList.contains("sombre");
  boutonTheme.textContent = estSombre ? "☀️" : "🌙";
  localStorage.setItem("theme", estSombre ? "sombre" : "clair");
});


/* ================================================
   3. PHOTO DE PROFIL — Upload d'image
   ================================================
   CONCEPT : FileReader API
   Lit un fichier local depuis le navigateur
   et le convertit en URL base64 affichable.
   ================================================ */

const avatar     = document.getElementById("avatar");
const inputPhoto = document.getElementById("input-photo");

avatar.addEventListener("click", () => inputPhoto.click());

inputPhoto.addEventListener("change", (e) => {
  const fichier = e.target.files[0];
  if (!fichier || !fichier.type.startsWith("image/")) return;

  const lecteur = new FileReader();
  lecteur.onload = (ev) => {
    avatar.style.backgroundImage    = `url(${ev.target.result})`;
    avatar.style.backgroundSize     = "cover";
    avatar.style.backgroundPosition = "center";
    avatar.textContent = "";
  };
  lecteur.readAsDataURL(fichier);
});


/* ================================================
   4. FORMULAIRE DE CONTACT — Validation
   ================================================
   CONCEPT : Regex /pattern/.test(valeur)
   Vérifie le format d'une chaîne de caractères.
   ================================================ */

const formulaire = document.getElementById("formulaire-contact");

formulaire.addEventListener("submit", (e) => {
  e.preventDefault();

  const nom      = document.getElementById("champ-nom").value.trim();
  const email    = document.getElementById("champ-email").value.trim();
  const message  = document.getElementById("champ-message").value.trim();
  const btn      = document.getElementById("btn-envoyer");
  const retour   = document.getElementById("retour-formulaire");

  const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!nom)          return afficherRetour(retour, "❌ Veuillez entrer votre nom.", "erreur");
  if (!emailValide)  return afficherRetour(retour, "❌ Adresse email invalide.", "erreur");
  if (message.length < 10) return afficherRetour(retour, "❌ Message trop court (min. 10 caractères).", "erreur");

  btn.textContent = "Envoi en cours…";
  btn.disabled = true;

  setTimeout(() => {
    afficherRetour(retour, `✅ Merci ${nom} ! Ton message a bien été envoyé.`, "succes");
    formulaire.reset();
    btn.textContent = "Envoyer le message";
    btn.disabled = false;
  }, 1500);
});

function afficherRetour(el, msg, type) {
  el.textContent   = msg;
  el.className     = `retour-formulaire ${type}`;
  el.style.display = "block";
  setTimeout(() => { el.style.display = "none"; }, 4000);
}


/* ================================================
   5. ANIMATION AU DÉFILEMENT
   ================================================ */

const cartes = document.querySelectorAll(".carte-competence, .carte-projet");

const observateur = new IntersectionObserver(
  (entrees) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.style.opacity   = "1";
        entree.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.15 }
);

cartes.forEach((carte) => {
  carte.style.opacity    = "0";
  carte.style.transform  = "translateY(24px)";
  carte.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observateur.observe(carte);
});
