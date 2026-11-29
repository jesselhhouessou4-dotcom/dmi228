/**
 * Logo Vioum. Deux versions, choisies automatiquement selon le thème :
 * - thème sombre : couleurs d'origine du logo ;
 * - thème clair : mot VIOUM en sombre et violets plus soutenus, directement sur le fond clair (aucun fond ajouté).
 * "icone" = le V seul ; "complet" / "grand" / "hero" = logo avec le mot VIOUM et le slogan « Don't mind it » centré dessous.
 */
export function Logo({ variante = "complet", className = "" }: { variante?: "complet" | "grand" | "hero" | "icone"; className?: string }) {
  const [largeur, hauteur, taille] =
    variante === "icone" ? [33, 32, "h-8"]
    : variante === "hero" ? [362, 120, "h-24 md:h-32"]
    : variante === "grand" ? [242, 80, "h-20"]
    : [145, 48, "h-9 sm:h-12"];
  const sombre = variante === "icone" ? "/logo-vioum-mark.png" : "/logo-vioum.png";
  const clair = variante === "icone" ? "/logo-vioum-mark-clair.png" : "/logo-vioum-clair.png";
  return (
    <span className={`inline-flex ${className}`}>
      <img src={sombre} alt="Vioum" width={largeur} height={hauteur} className={`${taille} w-auto hidden dark:block`} />
      <img src={clair} alt="Vioum" width={largeur} height={hauteur} className={`${taille} w-auto block dark:hidden`} />
    </span>
  );
}
