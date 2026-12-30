/** What is printed on a phone key. The asterisk of the font is too small. */
export function KeySymbol({ symbol }: { symbol: string }) {
  if (symbol !== '*') return symbol;
  return (
    <svg className="asterisk" viewBox="0 0 20 20" role="img" aria-label="*">
      <path d="M10 1.5v17M2.6 5.75l14.8 8.5M17.4 5.75l-14.8 8.5" />
    </svg>
  );
}
