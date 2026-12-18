// @ts-check

/**
 * Charge un fragment fourni par une fonction asynchrone.
 * @param {function} loader Permet de charger le fragment
 * @returns {Promise<any>} Le fragment
 */
export async function loadFragment(loader) {
  const RESULT = await loader();
  return RESULT;
}

/**
 * Charge un fragment et construit son message de statut.
 * @param {function} loader Permet de charger le fragment
 * @returns {string} Un text décrivant le fragment reçu
 */
export async function fragmentStatus(loader) {
  const RESULT = await loader();
  return `Fragment reçu : ${RESULT}`;
}

/**
 * Charge un fragment et gère une éventuelle erreur.
 * @param {function} loader Permet de charger le fragment
 * @returns {string} Le fragment ou un message d'erreur
 */
export async function safeLoad(loader) {
  try {
    const RESULT = await loadFragment(loader);
    return RESULT;
  } catch (error) {
    return "Fragment indisponible";
  }
}

/**
 * Charge deux fragments successivement.
 */
export async function loadSequence(firstLoader, secondLoader) {
  let fragmentList = [];
  fragmentList.push(await loadFragment(firstLoader));
  fragmentList.push(await loadFragment(secondLoader));
  return fragmentList;
}

/**
 * Vérifie l'état d'un portail distant et gère les erreurs.
 */
export async function openPortal(loader) {
  // TODO
}
