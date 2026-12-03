# Shelf — a small React CRUD app

A reading shelf you can add to, search, edit and delete from. Built with React 19 and Vite,
small enough to read in one sitting. **Everything in this project is React (JSX) — there is no
hand-written HTML page and no separate CSS file per component.**

## Run it

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

Production build: `npm run build`, then `npm run preview`.

## Where each CRUD operation lives

| Operation | In the app | In the code |
| --- | --- | --- |
| Create | "Add a book", then save | `addBook()` in `src/App.jsx` |
| Read | the shelves, the List view, the search box | `books` state + `visibleBooks` in `src/App.jsx` |
| Update | click a spine (or Edit in the list) | `updateBook()` in `src/App.jsx` |
| Delete | "Delete book" in the edit dialog | `deleteBook()` in `src/App.jsx` |

## Files

```
index.html                     Vite's boot file (no UI here)
src/main.jsx                   mounts <App /> into #root
src/App.jsx                    all state + the four CRUD functions
src/index.css                  the stylesheet for the whole app
src/lib/books.js               seed data, localStorage load, helpers
src/components/Toolbar.jsx     search, Shelf/List switch, Add button
src/components/Shelf.jsx       shelf view, one section per status
src/components/BookSpine.jsx   one book on a shelf
src/components/BookTable.jsx   list view with Edit / Delete buttons
src/components/BookDialog.jsx  add + edit form (a native <dialog>)
src/components/Toast.jsx       "Removed …" message with Undo
src/components/EmptyState.jsx  empty shelf / no search results
```

## What I learned

This project helped me understand React in a practical way. At first I was
writing all the UI in a few places, but later I learned how to split it into
components and manage data with state and props.

- Broke the UI into small components like `Toolbar`, `Shelf`, `BookTable`,
  `BookDialog`, and `Toast`.
- Learned how to use JSX to mix HTML-like elements with JavaScript logic,
  conditions, and `map()`.
- Used `useState` in `App.jsx` for the books, search, shelf/list view, and dialog.
- Passed data to child components with props and sent actions back using callback
  functions.
- Used functional state updates like `setBooks(previous => ...)` while adding,
  editing, and deleting books.
- Used `useEffect` to save books in `localStorage`, so they remain after refreshing
  the page.
- Used `useMemo` for search filtering and `useRef` to manage focus inside the dialog.
- Built the complete add, view, edit, and delete flow. I also added Undo after
  deleting a book.
- Made search work for both the title and author. When nothing matches, the app
  shows an empty state with a clear search button.
- Used the same `BookDialog` component for both add and edit.
- Learned controlled inputs, title validation, status radio buttons, and star
  ratings.
- Used the native `<dialog>` element for the add/edit modal and handled cancel
  and focus behavior.
- Kept sample books and helper functions in `src/lib/books.js`.
- Used the same book data for the shelf view and list view.
- Used CSS variables, Flexbox, responsive sizing, media queries, hover effects,
  and transitions.
- Added labels, keyboard focus, and `aria` attributes to make the controls easier
  to use.
- Kept components, data helpers, and CSS in separate files.
- Learned to run the Vite dev server, check bugs in the browser, and create a
  production build.
