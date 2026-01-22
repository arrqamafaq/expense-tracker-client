// numeric enums also have the reverse mapping (value -> name), so only names are picked
export function getEnumOptions<T extends number>(
  enumData: Record<string, string | T>,
) {
  return Object.entries(enumData)
    .filter((entry): entry is [string, T] => typeof entry[1] === "number")
    .map(([label, value]) => ({ label, value }));
}
