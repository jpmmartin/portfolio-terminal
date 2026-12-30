/**
 * A text of the content: what goes between `**` stands out, and words such as
 * “3-D” or “e-commerce” are not split between two lines.
 */
export function Rich({ text }: { text: string }) {
  return text.split('**').map((part, index) => {
    const words = part.split(/(\S*\w-\w\S*)/).map((piece, position) =>
      position % 2 ? (
        <span key={position} className="nowrap">
          {piece}
        </span>
      ) : (
        piece
      ),
    );
    return index % 2 ? <strong key={index}>{words}</strong> : words;
  });
}
