// ============================================================
// FOCUS DES FENÊTRES (modales)
// Au clavier, une fenêtre doit se comporter comme une petite page :
//   • le focus entre dedans dès l'ouverture ;
//   • Tab et Maj+Tab tournent dans la fenêtre, sans sortir derrière ;
//   • Échap ferme la fenêtre (si elle est fermable) ;
//   • le focus revient sur le bouton qui l'a ouverte.
// Usage : const ref = useRef(null);
//         useFocusFenetre(ref, onFerme, fenetreOuverte);
// ============================================================

import { useEffect, useRef } from 'react';

const SELECTEUR = 'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

export function useFocusFenetre(refConteneur, onFerme, actif = true) {
  // Le rappel est gardé dans une référence : l'effet ne se relance pas
  // à chaque rendu, donc le focus n'est pas volé pendant la saisie.
  const fermer = useRef(onFerme);
  fermer.current = onFerme;

  useEffect(() => {
    const conteneur = refConteneur.current;
    if (!actif || !conteneur) return undefined;

    const precedent = document.activeElement;
    const visibles = () =>
      [...conteneur.querySelectorAll(SELECTEUR)].filter((el) => el.offsetParent !== null);

    // Première commande de la fenêtre : la croix de fermeture en général
    visibles()[0]?.focus();

    function surTouche(evenement) {
      if (evenement.key === 'Escape' && fermer.current) {
        evenement.preventDefault();
        fermer.current();
        return;
      }
      if (evenement.key !== 'Tab') return;

      const liste = visibles();
      if (liste.length === 0) return;

      const premier = liste[0];
      const dernier = liste[liste.length - 1];
      if (evenement.shiftKey && document.activeElement === premier) {
        evenement.preventDefault();
        dernier.focus();
      } else if (!evenement.shiftKey && document.activeElement === dernier) {
        evenement.preventDefault();
        premier.focus();
      }
    }

    document.addEventListener('keydown', surTouche);
    return () => {
      document.removeEventListener('keydown', surTouche);
      if (precedent instanceof HTMLElement) precedent.focus();
    };
  }, [refConteneur, actif]);
}
