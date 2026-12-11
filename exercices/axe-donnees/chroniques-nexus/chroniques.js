// @ts-check

/**
 * Représente une découverte conservée dans les Archives.
 */
export class Discovery {
/**
 * Crée une nouvelle découverte.
 * @param {string} name Le nom de la découverte
 * @param {Date} date La date de la découverte
 * @param {number} importance L'importance de la découverte
 */
  constructor(name, date, importance) {
    this.name = name;
    this.date = date;
    this.importance = importance;
  }

  /**
   * Indique si la découverte est importante.
   * @returns {boolean} si il est important ou non (>= 4)
   */
  isImportant() {
    return this.importance >= 4;
  }

  /**
   * Retourne l'année de la découverte.
   * @returns {number} L'année de la découverte
   */
  year() {
    return this.date.getFullYear();
  }
}

/**
 * Calcule le nombre de jours entre deux dates.
 * @param {Date} date1 Première date
 * @param {Date} date2 Deuxième date
 * @returns {number} Le nombre de jour entre les deux dates
 */
export function daysBetween(date1, date2) {
  return (date2.getTime() - date1.getTime()) / (1000 * 60 * 60 * 24);
}

/**
 * Recherche une découverte par son nom.
 * @param {any} discoveries La découverte
 * @param {string} name Le nom à trouver
 * @returns {any} Si c'est la bonne découverte ou non
 */
export function findDiscovery(discoveries, name) {
  for (let index = 0; index < discoveries.length; index++) {
    if(discoveries[index].name == name){
      return discoveries[index];
    }
  }
}

/**
 * Construit un résumé d'une découverte.
 * @param {Discovery} discovery La découverte
 * @returns {string} Le résumé de la découverte
 */
export function discoverySummary(discovery) {
  return `${discovery.name} - ${discovery.year()}`
}
