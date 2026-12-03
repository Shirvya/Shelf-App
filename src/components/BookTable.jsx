import EmptyState from "./EmptyState.jsx";
import { statusLabel } from "../lib/books.js";

function Stars({ rating }) {
  if (!rating) return <span className="rating none">Not rated</span>;
  let out = "";
  for (let i = 0; i < 5; i++) out += i < rating ? "★" : "☆";
  return (
    <span className="rating" aria-label={`${rating} out of 5`}>
      {out}
    </span>
  );
}


export default function BookTable({
  books,
  visibleBooks,
  query,
  onClearSearch,
  onAdd,
  onEdit,
  onDelete
}) {
  if (visibleBooks.length === 0) {
    return books.length === 0 ? (
      <EmptyState
        title="Your shelf is empty"
        body="Add a book to see it in this list."
        actionLabel="Add a book"
        onAction={onAdd}
      />
    ) : (
      <div className="empty">
        <h2>Nothing matches “{query.trim()}”</h2>
        <p>Try part of a title or an author’s name.</p>
        <button
          type="button"
          className="btn btn-ghost"
          data-action="clear-search"
          onClick={onClearSearch}
        >
          Clear search
        </button>
      </div>
    );
  }

  const order = { want: 0, reading: 1, finished: 2 };
  const sorted = visibleBooks.slice().sort((a, b) => {
    if (order[a.status] !== order[b.status]) return order[a.status] - order[b.status];
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="table-wrap">
      <table>
        <caption className="visually-hidden">All books, sorted by shelf then title</caption>
        <thead>
          <tr>
            <th scope="col">Book</th>
            <th scope="col">Author</th>
            <th scope="col">Where it stands</th>
            <th scope="col">Rating</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((book) => (
            <tr key={book.id}>
              <td className="book-title">{book.title}</td>
              <td className="author">{book.author || "—"}</td>
              <td>
                <span className="pill">{statusLabel(book.status)}</span>
              </td>
              <td>
                <Stars rating={book.rating} />
              </td>
              <td>
                <div className="row-actions">
                  <button
                    type="button"
                    className="mini"
                    data-edit={book.id}
                    aria-label={`Edit ${book.title}`}
                    onClick={() => onEdit(book)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="mini danger"
                    data-del={book.id}
                    aria-label={`Delete ${book.title}`}
                    onClick={() => onDelete(book.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
