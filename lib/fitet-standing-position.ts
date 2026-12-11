const FITET_CLASSIFICA =
  "https://portale.fitet.org/risultati/campionati/classifica_squadre.php";

/** La classifica in home si rinfresca da sola, senza un nuovo deploy. */
export const FITET_STANDINGS_REVALIDATE_SECONDS = 1800;

function decodeFitetHtml(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let start = 0;
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xef &&
    bytes[1] === 0xbb &&
    bytes[2] === 0xbf
  ) {
    start = 3;
  }
  return new TextDecoder("windows-1252")
    .decode(bytes.subarray(start))
    .replace(/^\uFEFF/, "");
}

/**
 * Posizione in classifica (1 = prima). Il portale non ha una colonna «Pos»:
 * l’ordine delle squadre è già quello di classifica. In ogni girone c’è una sola
 * squadra con «Pistoia» nel nome (Virtus, A, B o D3).
 */
export function clubPositionFromStandingsHtml(html: string): number | null {
  const names = [
    ...html.matchAll(
      /percentuali\.php\?SQUADRA=\d+&(?:amp;)?CAM=\d+>([^<]+)<\/a>/gi,
    ),
  ];
  const index = names.findIndex((match) => /pistoia/i.test(match[1] ?? ""));
  return index >= 0 ? index + 1 : null;
}

export async function fetchClubStandingPosition(
  camId: number,
): Promise<number | null> {
  if (!Number.isInteger(camId) || camId <= 0) return null;

  try {
    const res = await fetch(`${FITET_CLASSIFICA}?CAM=${camId}`, {
      next: { revalidate: FITET_STANDINGS_REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const html = decodeFitetHtml(await res.arrayBuffer());
    return clubPositionFromStandingsHtml(html);
  } catch {
    return null;
  }
}
