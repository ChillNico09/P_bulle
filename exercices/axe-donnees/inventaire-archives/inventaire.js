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
 * @param {any[]} inventory L'inventaire
 * @returns L'inventaire sans le dernier artefact
 */
export function removeLastArtifact(inventory) {
  return inventory.pop();
}

/**
 * Remplace un artefact à une position donnée.
 * @param {any[]} inventory L'inventaire
 * @param {number} index L'index dans l'inventaire
 * @param {string} artifact L'artefact à remplacer
 * @returns L'inventaire avec l'artefact à la position index remplacé par artifact
 */
export function replaceArtifact(inventory, index, artifact) {
  inventory[index] = artifact
  return inventory;
}

/**
 * Recherche un artefact par son nom.
 * @param {any[]} inventory L'inventaire
 * @param {string} name Le nom de l'artefact à trouver
 * @returns Si l'artefact éxiste dans l'inventaire ou non
 */
export function findArtifact(inventory, name) {
  return inventory.find((element) =>{
    if(element === name)
      {
        return name
      }
    }
  );
}

/**
 * Normalise le nom d'un artefact.
 * @param {string} name Le nom à normaliser 
 * @returns Le nom sans espace et en minuscule
 */
export function normalizeArtifactName(name) {
  return name.replaceAll(" ", "").toLowerCase();
}

/**
 * Indique si un code commence par le préfixe des Archives.
 * @param {string} code Le code à vérifier
 * @returns Si le code commence par "ARC-42"
 */
export function isArchiveCode(code) {
  return code.startsWith("ARC-42");
}
