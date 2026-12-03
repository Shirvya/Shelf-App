export default function Toolbar({ query, onQuery, view, onView, onAdd }) {
  return (
    <div className="toolbar reveal" style={{ "--i": 1 }}>
      <label className="search">
        <span className="visually-hidden">Search by title or author</span>
        <input
          id="search"
          type="search"
          placeholder="Search by title or author"
          autoComplete="off"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
        />
      </label>

      <div className="viewswitch" role="group" aria-label="View">
        <button
          type="button"
          className="seg"
          id="viewShelf"
          aria-pressed={view === "shelf"}
          onClick={() => onView("shelf")}
        >
          Shelf
        </button>
        <button
          type="button"
          className="seg"
          id="viewList"
          aria-pressed={view === "list"}
          onClick={() => onView("list")}
        >
          List
        </button>
      </div>

      <button type="button" className="btn btn-primary" id="addBtn" onClick={onAdd}>
        Add a book
      </button>
    </div>
  );
}
