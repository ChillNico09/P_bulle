// @ts-check

/**
 * Ajoute un artefact à l'inventaire.
 * @param {any[]} inventory L'inventaire
 * @param {any} artifact L'artéfact à ajouter dans l'inventaire
 * @returns {any[]} L'inventaire avec l'artéfact rajouter
 */
export function addArtifact(inventory, artifact) {
  inventory.push(artifact)
  return inventory;
}

/**
 * Retire le dernier artefact de l'inventaire.
 */
export function removeLastArtifact(inventory) {
  return inventory.pop();
  // TODO
}

/**
 * Remplace un artefact à une position donnée.
 */
export function replaceArtifact(inventory, index, artifact) {
  // TODO
}

/**
 * Recherche un artefact par son nom.
 */
export function findArtifact(inventory, name) {
  // TODO
}

/**
 * Normalise le nom d'un artefact.
 */
export function normalizeArtifactName(name) {
  // TODO
}

/**
 * Indique si un code commence par le préfixe des Archives.
 */
export function isArchiveCode(code) {
  // TODO
}
