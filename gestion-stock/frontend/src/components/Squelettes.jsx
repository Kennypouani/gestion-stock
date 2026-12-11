// ============================================================
// SQUELETTES — Écrans de chargement visuels
// Chaque bloc gris remplace le contenu qui arrive de l'API.
// Le lecteur d'écran annonce « Chargement… » (texte sr-only).
// Les styles sont dans App.css (classes « squelette-* »).
// ============================================================

// Texte lu par les lecteurs d'écran, invisible à l'écran
function AnnonceChargement() {
  return <span className="sr-only">Chargement…</span>;
}

// --- Rangée de cartes de statistiques ---
export function SqueletteCartes({ nombre = 9, annonce = true }) {
  return (
    <div
      className="squelette squelette-cartes"
      role={annonce ? 'status' : undefined}
      aria-live={annonce ? 'polite' : undefined}
    >
      {annonce && <AnnonceChargement />}
      {Array.from({ length: nombre }, (_, i) => (
        <div key={i} className="squelette-bloc squelette-carte" />
      ))}
    </div>
  );
}

// --- Tableau : lignes de cellules grises ---
export function SqueletteTableau({ lignes = 5, colonnes = 4, annonce = true }) {
  return (
    <div
      className="squelette squelette-tableau"
      role={annonce ? 'status' : undefined}
      aria-live={annonce ? 'polite' : undefined}
    >
      {annonce && <AnnonceChargement />}
      {Array.from({ length: lignes }, (_, i) => (
        <div
          key={i}
          className="squelette-ligne"
          style={{ gridTemplateColumns: `repeat(${colonnes}, 1fr)` }}
        >
          {Array.from({ length: colonnes }, (_, j) => (
            <span key={j} className="squelette-bloc squelette-texte" />
          ))}
        </div>
      ))}
    </div>
  );
}

// --- Bloc de contenu : un titre puis des lignes ---
export function SqueletteLignes({ lignes = 3 }) {
  return (
    <div className="squelette" role="status" aria-live="polite">
      <AnnonceChargement />
      <div className="squelette-bloc squelette-titre" />
      {Array.from({ length: lignes }, (_, i) => (
        <div key={i} className="squelette-bloc squelette-texte" />
      ))}
    </div>
  );
}

// --- Grille de cartes produits (écran Caisse) ---
// Les cartes se placent directement dans la grille du catalogue.
export function SqueletteCatalogue({ nombre = 6 }) {
  return (
    <>
      <span className="sr-only" role="status" aria-live="polite">Chargement…</span>
      {Array.from({ length: nombre }, (_, i) => (
        <div key={i} className="squelette-bloc squelette-carte-produit" />
      ))}
    </>
  );
}

// --- Tableau de bord complet : cartes + deux blocs de tableau ---
export function SqueletteTableauDeBord() {
  return (
    <div className="squelette" role="status" aria-live="polite">
      <AnnonceChargement />
      <SqueletteCartes nombre={9} annonce={false} />
      {[3, 4].map((lignes, i) => (
        <section className="bloc" key={i}>
          <div className="squelette-bloc squelette-titre" />
          <SqueletteTableau lignes={lignes} colonnes={4} annonce={false} />
        </section>
      ))}
    </div>
  );
}

// --- Bloc ventes : 4 cartes de période + courbe ---
export function SqueletteVentes() {
  return (
    <div className="squelette" role="status" aria-live="polite">
      <AnnonceChargement />
      <section className="bloc">
        <div className="squelette-bloc squelette-titre" />
        <SqueletteCartes nombre={4} annonce={false} />
      </section>
      <section className="bloc">
        <div className="squelette-bloc squelette-titre" />
        <div className="squelette-bloc squelette-graphique" />
      </section>
    </div>
  );
}

// --- Page entière (vérification de la session au démarrage) ---
export function SquelettePage() {
  return (
    <div className="squelette squelette-page" role="status" aria-live="polite">
      <AnnonceChargement />
      <div className="squelette-bloc squelette-entete" />
      <SqueletteCartes nombre={8} annonce={false} />
      <section className="bloc">
        <div className="squelette-bloc squelette-titre" />
        <SqueletteTableau lignes={5} colonnes={4} annonce={false} />
      </section>
    </div>
  );
}
