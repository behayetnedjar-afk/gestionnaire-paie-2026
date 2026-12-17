import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { calculerBulletin, type SaisieBulletin } from '../src';
import { chargerParametres } from './aide';

/** Les sujets d'examen : le brut détaillé « à la main » dans le corrigé doit être celui du moteur. */
interface Cas { id: string; saisie: SaisieBulletin; corrige: { brut: Array<[string, string, number]> } }
const cas: Cas[] = JSON.parse(readFileSync(resolve(__dirname, '../../contenu/cas-examen/cas-examen.json'), 'utf8'));
const json = chargerParametres();

describe('sujets d\'examen : cohérence corrigé / moteur', () => {
  it('5 sujets présents', () => expect(cas.length).toBe(5));
  for (const c of cas) {
    it(`${c.id} : brut du corrigé = brut du moteur, ligne par ligne`, () => {
      const r = calculerBulletin(c.saisie, json);
      const lignesBrut = r.lignes.filter((l) => l.section === 'brut').map((l) => l.montantSalarial);
      expect(lignesBrut).toEqual(c.corrige.brut.map((b) => b[2]));
      const total = Math.round(c.corrige.brut.reduce((s, b) => s + b[2], 0) * 100) / 100;
      expect(r.brut).toBe(total);
      expect(r.netPaye).toBeGreaterThan(0);
    });
  }
});
