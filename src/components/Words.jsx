// Divide um texto em palavras para animar uma a uma (classe .w em index.css).
// --i é a posição da palavra e --n o total; quem anima é o CSS.
export default function Words({ children }) {
  const words = children.trim().split(/\s+/);
  return words.map((word, i) => (
    <span key={i}>
      <span className="w" style={{ "--i": i, "--n": words.length }}>{word}</span>
      {i < words.length - 1 && " "}
    </span>
  ));
}
