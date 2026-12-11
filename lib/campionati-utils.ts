export function categorySlug(code: string): string {
  return code.toLowerCase().replace("/", "-");
}

export function categoryAnchor(code: string): string {
  return `campionato-${categorySlug(code)}`;
}

export function teamAnchor(code: string): string {
  return `squadra-${categorySlug(code)}`;
}

export function campionatiSectionHref(code: string): string {
  return `/campionati#${categoryAnchor(code)}`;
}

export function giocatoriTeamHref(code: string): string {
  return `/giocatori#${teamAnchor(code)}`;
}

export function formatStandingPosition(position: number): string {
  if (position === 1) return "1° posto";
  return `${position}° posto`;
}
