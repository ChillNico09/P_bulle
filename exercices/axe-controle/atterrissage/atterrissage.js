// @ts-check

export const DESCENT_SPEED = -10;
export const MAX_WIND = 3;

/**
 * Calcule la vitesse verticale en tenant compte du vent.
 * @param {number} wind La vitesse de vent
 * @returns {number} La vitesse verticale en tenant compte de wind.
 */
export function verticalSpeed(wind) {
  return wind + DESCENT_SPEED;
}

/**
 * Calcule l'altitude suivante du drone.
 * @param {number} altitude Altitude actuel
 * @param {number} wind Vitesse du vent
 * @returns {number} Altitude suivante
 */
export function nextAltitude(altitude, wind) {
  let nextAlt = altitude + verticalSpeed(wind);
  return nextAlt >= 0 ? nextAlt : 0;
}

/**
 * Génère une valeur aléatoire de vent.
 * @returns {number} Un nombre aléatoire entre 0 et 3
 */
export function randomWind() {
  return Math.random() * MAX_WIND;
}

/**
 * Simule un atterrissage et compte sa durée.
 * @param {number} startAltitude Altitude de départ
 * @returns {number} Nombre de secondes pour attérir
 */
export function landingDuration(startAltitude) {
  let altitude = startAltitude;
  let secondPassed = 0;
  while (altitude > 0) {
    let wind = randomWind();
    altitude = nextAltitude(altitude, wind);
    secondPassed++;
  }
  return secondPassed;
  
}

/**
 * Indique si le drone atterrit avant l'épuisement de sa batterie.
 * @param {number} startAltitude Altitude de départ
 * @param {number} battery Batterie de départ
 * @returns {boolean} Si il a pu attérir ou non
 */
export function hasGracefullyLanded(startAltitude, battery) {
  let secondNeeded = landingDuration(startAltitude);
  return battery - secondNeeded >= 0;
}
