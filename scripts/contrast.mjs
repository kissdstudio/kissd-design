/**
 * WCAG 2.x contrast ratio, shared by the validators and the MCP server
 * (lib/mcp) so both always agree on the number.
 */

/** @param {string} hex 6-digit hex, with or without "#" */
const luminance = (hex) => {
  const clean = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(clean.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/**
 * @param {string} fgHex 6-digit hex
 * @param {string} bgHex 6-digit hex
 * @returns {number} unrounded ratio, 1 to 21
 */
export function contrastRatio(fgHex, bgHex) {
  const [hi, lo] = [luminance(fgHex), luminance(bgHex)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}
