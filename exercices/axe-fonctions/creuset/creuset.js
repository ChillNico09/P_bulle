// @ts-check
import {sumFragments, averageFragments} from '../fragments-energie/fragments.js';

/**
 * Crée une formule à partir d'un nom et d'un nombre variable d'ingrédients.
 * @param {string} name Le nom de la recette
 * @param  {...any} ingredients La liste des ingrédients
 * @returns {object} La recette créer
 */
export function createFormula(name, ...ingredients) {
  class Formula{
    constructor(name, ...ingredients){
      this.name = name;
      this.ingredients = ingredients;
      this.energy = sumFragments(...ingredients);
    }
  }
  return new Formula(name, ...ingredients);
}

/**
 * Répartit une énergie en parts égales.
 * @param {number} energy L'energie total
 * @param {number} parts Par combien il faut répartir
 * @returns {object} L'energie départager
 */
export function splitEnergy(energy, parts) {
  class splitEnergy{
    constructor(remainder, share){
      this.remainder = remainder;
      this.share = share;
    }
  }
  return new splitEnergy(energy % parts, Math.floor(energy / parts));
}

/**
 * Analyse les ingrédients d'une formule.
 * @param {any} formula La formule
 * @returns {object} Une analyse de la formule
 */
export function analyzeFormula(formula) {
  let smallestNumber = 99999;
  let highestNumber = 0;
  let totalCount = 0;
  class AnalysedFormula{
    constructor(name, count, min, max, average){
      this.name = name;
      this.count = count;
      this.min = min;
      this.max = max;
      this.average = average;
    }
  }

  for (const element of formula.ingredients) {
    smallestNumber = smallestNumber <= element ? smallestNumber : element;
    highestNumber = highestNumber >= element ? highestNumber : element;
    totalCount++;
  }
  return new AnalysedFormula(formula.name, totalCount, smallestNumber == 99999 ? null : smallestNumber, highestNumber == 0 ? null : highestNumber,  Number.isNaN(averageFragments(...formula.ingredients)) ? null : averageFragments(...formula.ingredients) );
}

/**
 * Compare l'énergie de deux formules.
 * @param {any} first Premier formule
 * @param {any} second Deuxieme formule
 * @returns {object} Le résultat de la comparaison
 */
export function compareFormulas(first, second) {
  class ComparedFormulas{
    constructor(strongest, gap){
      this.strongest = strongest;
      this.gap = gap;
    }
  }
  let strongest = sumFragments(...first.ingredients) == sumFragments(...second.ingredients) ? null : 
  sumFragments(...first.ingredients) > sumFragments(...second.ingredients) ? first : second;
  
  let weakest = strongest == first ? second : first;
  let gap = strongest == null ? 0 : sumFragments(...strongest.ingredients) - sumFragments(...weakest.ingredients);
  return new ComparedFormulas(strongest == null ? null : strongest.name, gap);
}

/**
 * Fusionne deux formules en une nouvelle formule, sans modifier les originales.
 * @param {string} name 
 * @param {any} first La premiere formule
 * @param {any} second La deuxieme formule
 * @returns {object} Une nouvelle formule qui est la fusion des 2 precedentes
 */
export function fuseFormulas(name, first, second) {
  return createFormula(name, ...(first.ingredients.concat(second.ingredients)));
}
