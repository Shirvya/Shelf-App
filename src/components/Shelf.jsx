import BookSpine from "./BookSpine.jsx";
import EmptyState from "./EmptyState.jsx";
import { STATUSES } from "../lib/books.js";


export default function Shelf({
  books,
  visibleBooks,
  query,
  newId,
  onClearSearch,
  onAdd,
  onEdit
}) {
  if (books.length === 0) {
    return (
      <EmptyState
        title="Your shelf is empty"
        body="Add the first book and it will show up here as a spine on a shelf."
        actionLabel="Add a book"
        onAction={onAdd}
      />
    );
  }

  if (visibleBooks.length === 0) {
    return (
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

  return (
    <>
      {STATUSES.map((status, index) => {
        const group = visibleBooks.filter((book) => book.status === status.key);
        if (query && group.length === 0) return null;

        return (
          <section className="shelf-block reveal" style={{ "--i": index + 2 }} key={status.key}>
            <div className="shelf-head">
              <h2>{status.label}</h2>
              <span className="shelf-count">
                {group.length} {group.length === 1 ? "book" : "books"}
              </span>
            </div>

            <div className="shelf-scroll">
              <div className="shelf-inner">
                <div className="books">
                  {group.length === 0 ? (
                    <p className="books-empty">{status.empty}</p>
                  ) : (
                    group.map((book) => (
                      <BookSpine
                        key={book.id}
                        book={book}
                        isNew={book.id === newId}
                        onEdit={onEdit}
                      />
                    ))
                  )}
                </div>
                <div className="board" aria-hidden="true"></div>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
