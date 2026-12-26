/** Uses a real minus sign, which screen readers and line breaks handle better than a hyphen. */
export function signed(value: number): string {
  if (value === 0) return '0';
  return `${value > 0 ? '+' : '−'}${Math.abs(value)}`;
}
