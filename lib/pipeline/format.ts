export function formatRating(rating: number | undefined | null): string {
  return rating != null ? `${rating.toFixed(1)}/10` : "—";
}
