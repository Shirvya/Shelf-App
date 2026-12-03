import { hash, CLOTH } from "../lib/books.js";

export default function BookSpine({ book, isNew, onEdit }) {
  const titleHash = hash(book.title);
  const sizeHash = hash(book.author + "|" + book.title);
  const width = 30 + (sizeHash % 4) * 5;
  const height = 112 + (titleHash % 9) * 7;
  const cloth = CLOTH[titleHash % CLOTH.length];

  return (
    <button
      type="button"
      className={"spine" + (isNew ? " is-new" : "")}
      data-id={book.id}
      style={{ "--w": width + "px", "--h": height + "px", "--cloth": cloth }}
      title={book.author ? `${book.title} — ${book.author}` : book.title}
      aria-label={`Edit ${book.title}${book.author ? ` by ${book.author}` : ""}`}
      onClick={() => onEdit(book)}
    >
      <span className="spine-label">{book.title}</span>
    </button>
  );
}
