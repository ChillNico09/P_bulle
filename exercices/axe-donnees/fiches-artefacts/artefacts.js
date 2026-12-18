// @ts-check

/**
 * Crée une fiche d'artefact.
 * @param {number} id L'id de l'artefact
 * @param {string} name Le nom de l'artefact
 * @param {number} power La puissance de l'artefact
 * @returns {JSON} Un object Json de l'artefact
 */
export function createArtifact(id, name, power) {
  return {
    id: id,
    name: name,
    power: power,
  };
}

/**
 * Construit le libellé d'un artefact.
 * @param {JSON} artifact L'artefact en format Json
 * @returns Un text disant le nom de l'artefact et sa puissance
 */
export function artifactLabel(artifact) {
  return `${artifact.name} (${artifact.power})`;
}

/**
 * Crée une copie d'un artefact avec une puissance augmentée.
 * @param {JSON} artifact L'artefact
 * @param {number} bonus La puissance bonus à ajouter
 * @returns {JSON} Une copie de l'artefact avec une puissance de bonus
 */
export function upgradeArtifact(artifact, bonus) {
  const copyArtifact = {
    ...artifact,
    power: artifact.power + bonus,
  };
  return copyArtifact;
}

/**
 * Crée une copie archivée d'un artefact.
 * @param {JSON} artifact L'artefact
 * @returns {JSON} Une archive de l'artefact
 */
export function archiveArtifact(artifact) {
  const archivedArtifact = {
    ...artifact,
    archived: true,
  };
  return archivedArtifact;
}

/**
 * Convertit un artefact en chaîne JSON.
 * @param {object} artifact L'artefact à convertir
 * @returns {JSON} L'artefact converti en JSON
 */
export function toJson(artifact) {
  return JSON.stringify(artifact);
}

/**
 * Recrée un artefact à partir d'une chaîne JSON.
 * @param {string} text L'artefact écrit comme texte
 * @returns {object} Transform le text en tant qu'un objet
 */
export function fromJson(text) {
  return JSON.parse(text);
}
