import { describe, expect, it } from 'vitest';
import { calculerBulletin, type ResultatBulletin, type SaisieBulletin } from '../src';
import { chargerParametres } from './aide';

const json = chargerParametres();
const ligne = (r: ResultatBulletin, code: string) => {
  const l = r.lignes.find((x) => x.code === code);
  if (!l) throw new Error(`Ligne ${code} absente`);
  return l;
};

/** Salarié 39 h type HCR : 17,33 h structurelles majorées à 10 %, taux horaire 13,00 €. */
const base: SaisieBulletin = {
  statut: 'non_cadre',
  effectif: 15,
  salaireBase: 1971.71,
  tauxHoraire: 13,
  heuresMajorees: [{ libelle: 'Heures supplémentaires à 10 %', heures: 17.33, majoration: 10, nature: 'supplementaire' }],
  tauxAT: 2,
  prelevementSource: { taux: 0 },
};

describe('heures majorées à un taux conventionnel', () => {
  const r = calculerBulletin(base, json);
  it('ligne HS10 au taux majoré', () => {
    const l = ligne(r, 'HS10');
    expect(l.tauxSalarial).toBe(14.3);
    expect(l.montantSalarial).toBe(247.82); // 17,33 × 14,30
  });
  it('ouvre droit à la réduction salariale et à la déduction patronale (moins de 20 salariés)', () => {
    expect(ligne(r, 'REDUC_HS_SAL').base).toBe(247.82);
    expect(ligne(r, 'DEDUC_HS_PAT').base).toBe(17.33);
  });
  it('les heures exonérées sortent de l\'assiette CSG/CRDS de droit commun', () => {
    expect(ligne(r, 'CSG_CRDS_HS').base).toBe(243.48); // 247,82 × 98,25 %
  });
});

describe('cotisation conventionnelle de prévoyance', () => {
  const r = calculerBulletin({
    ...base,
    cotisationsConventionnelles: [{ libelle: 'Prévoyance conventionnelle', assiette: 'tranche_A', tauxSalarial: 0.5, tauxPatronal: 0.5, prevoyance: true }],
  }, json);
  const sans = calculerBulletin(base, json);
  it('ligne calculée sur la tranche A', () => {
    const l = ligne(r, 'CONV1');
    expect(l.base).toBe(r.tranches.A);
    expect(l.montantPatronal).toBe(Math.round(r.tranches.A * 0.5) / 100);
  });
  it('part patronale réintégrée dans l\'assiette CSG et soumise au forfait social (11 salariés et plus)', () => {
    const patronal = ligne(r, 'CONV1').montantPatronal ?? 0;
    expect(ligne(r, 'CSG_DED').base).toBeCloseTo((ligne(sans, 'CSG_DED').base ?? 0) + patronal, 2);
    expect(ligne(r, 'FORFAIT_SOCIAL').base).toBe(patronal);
  });
  it('part salariale déduite du net imposable', () => {
    expect(r.netImposable).toBeLessThan(sans.netImposable);
  });
});
