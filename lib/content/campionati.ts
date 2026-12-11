export type FixtureRow = {
  date: string;
  match: string;
  venue: string;
  time: string;
};

export type StandingsRow = {
  position: number;
  team: string;
  points: number;
  id: number;
  iv: number;
  ipa: number;
  ip: number;
  pav: number;
  pap: number;
  sv: number;
  sp: number;
  pv: number;
  pp: number;
  pe: number;
};

export type CategoryData = {
  code: string;
  /** ID girone Portale Risultati FITeT (parametro CAM). 0 = non ancora pubblicato. */
  camId: number;
};

/** Codice stagione FITeT (parametro ANNO in Calendario.asp) — aggiornare a ogni stagione. */
export const FITET_SEASON_ANNO = 41;

/** Gironi Portale FITeT Toscana (stagione corrente) — aggiornare CAM a inizio campionato. */
const FITET_CAM_BY_CODE: Record<string, number> = {
  C2: 1002,
  "D1/A": 1006,
  "D1/B": 1007,
  "D2/A": 1011,
  "D2/B": 1012,
  D3: 1023,
};

export const categories: CategoryData[] = [
  "C2",
  "D1/A",
  "D1/B",
  "D2/A",
  "D2/B",
  "D3",
].map((code) => ({
  code,
  camId: FITET_CAM_BY_CODE[code] ?? 0,
}));
