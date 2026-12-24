/**
 * Hook conservé pour compatibilité ; l'effet Liquid Glass est désormais
 * rendu en pur CSS (sans lentille WebGL `liquid-gl`) afin d'éviter les
 * artefacts de réfraction/aberration chromatique sur les bords des cartes.
 */
export function useLiquidGlass(_deps: unknown[] = []) {
  // Rendu géré par `.liquid-glass`, `.alter-btn-primary` et `.alter-btn-secondary` dans global.css
}
