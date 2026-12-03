import { useState, useEffect, useMemo } from "react";
import Toolbar from "./components/Toolbar.jsx";
import Shelf from "./components/Shelf.jsx";
import BookTable from "./components/BookTable.jsx";
import BookDialog from "./components/BookDialog.jsx";
import Toast from "./components/Toast.jsx";
import { STORE_KEY, loadBooks, uid } from "./lib/books.js";

export default function App() {
  const [books, setBooks] = useState(loadBooks);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("shelf");
  const [dialog, setDialog] = useState(null);
  const [toast, setToast] = useState(null)
  const [newId, setNewId] = useState(null)
  const [storageOK, setStorageOK] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(books));
    } catch (error) {
      setStorageOK(false);
    }
  }, [books]);

  const visibleBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter((book) =>
      (book.title + " " + book.author).toLowerCase().includes(q)
    );
  }, [books, query]);


  function addBook(data) {
    const book = { ...data, id: uid(), added: new Date().toISOString() };
    setBooks((previous) => [...previous, book]);
    setNewId(book.id);
    setDialog(null);
  }


  function updateBook(id, data) {
    setBooks((previous) =>
      previous.map((book) => (book.id === id ? { ...book, ...data } : book))
    );
    setDialog(null);
  }

  function deleteBook(id) {
    const index = books.findIndex((book) => book.id === id);
    if (index === -1) return;

    const removed = books[index];
    setBooks((previous) => previous.filter((book) => book.id !== id));
    setToast({ text: `Removed “${removed.title}”.`, undo: { book: removed, index } });
    setDialog(null);
  }

  function undoDelete() {
    if (!toast || !toast.undo) return;
    const { book, index } = toast.undo;

    setBooks((previous) => {
      const copy = previous.slice();
      copy.splice(Math.min(index, copy.length), 0, book);
      return copy;
    });
    setToast(null);
  }

  const finished = books.filter((book) => book.status === "finished").length;

  return (
    <div className="wrap">
      <header className="page-head reveal" style={{ "--i": 0 }}>
        <div className="brandline">
          <span className="mark" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
          <span className="wordmark">shelf</span>
        </div>

        <div className="title-row">
          <div>
            <h1>Your shelf</h1>
            <p className="lede">
              Put a book on, move it along, take it off. Every change is saved the moment you make it.
            </p>
          </div>
          <p className="count" id="count" aria-live="polite">
            {query ? (
              <>
                <strong>{visibleBooks.length}</strong> of {books.length} books
              </>
            ) : (
              <>
                <strong>{books.length}</strong> books, <strong>{finished}</strong> finished
              </>
            )}
          </p>
        </div>
      </header>

      <Toolbar
        query={query}
        onQuery={setQuery}
        view={view}
        onView={setView}
        onAdd={() => setDialog({ mode: "add", book: null })}
      />

      <main>
        <div id="shelfView" hidden={view !== "shelf"}>
          <Shelf
            books={books}
            visibleBooks={visibleBooks}
            query={query}
            newId={newId}
            onClearSearch={() => setQuery("")}
            onAdd={() => setDialog({ mode: "add", book: null })}
            onEdit={(book) => setDialog({ mode: "edit", book })}
          />
        </div>

        <div id="listView" hidden={view !== "list"}>
          <BookTable
            books={books}
            visibleBooks={visibleBooks}
            query={query}
            onClearSearch={() => setQuery("")}
            onAdd={() => setDialog({ mode: "add", book: null })}
            onEdit={(book) => setDialog({ mode: "edit", book })}
            onDelete={deleteBook}
          />
        </div>
      </main>

      <footer className="footer">
        © 2026 Your Shelf. All rights reserved.
      </footer>

      {dialog && (
        <BookDialog
          mode={dialog.mode}
          book={dialog.book}
          onSave={(data) =>
            dialog.mode === "edit" ? updateBook(dialog.book.id, data) : addBook(data)
          }
          onDelete={dialog.mode === "edit" ? () => deleteBook(dialog.book.id) : null}
          onClose={() => setDialog(null)}
        />
      )}

      <Toast toast={toast} onUndo={undoDelete} onDismiss={() => setToast(null)} />
    </div>
  );
}
