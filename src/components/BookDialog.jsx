import { useState, useEffect, useRef } from "react";
import { STATUSES } from "../lib/books.js";


export default function BookDialog({ mode, book, onSave, onDelete, onClose }) {
  const [title, setTitle] = useState(book ? book.title : "");
  const [author, setAuthor] = useState(book ? book.author : "");
  const [status, setStatus] = useState(book ? book.status : "want");
  const [rating, setRating] = useState(book ? book.rating : 0);
  const [error, setError] = useState("");
  const dialogRef = useRef(null);
  const titleRef = useRef(null);


  useEffect(() => {
    const node = dialogRef.current;
    if (node && !node.open) node.showModal();
    if (titleRef.current) {
      titleRef.current.focus();
      if (mode === "edit") titleRef.current.select();
    }
  }, [mode]);

  useEffect(() => {
    const node = dialogRef.current;
    if (!node) return undefined;

    const handleCancel = (event) => {
      event.preventDefault();
      onClose();
    };
    node.addEventListener("cancel", handleCancel);
    return () => node.removeEventListener("cancel", handleCancel);
  }, [onClose]);

  function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("A book needs a title before it can go on the shelf.");
      if (titleRef.current) titleRef.current.focus();
      return;
    }

    setError("");
    onSave({ title: title.trim(), author: author.trim(), status, rating });
  }

  return (
    <dialog id="bookDialog" ref={dialogRef} aria-labelledby="dlgTitle">
      <form onSubmit={handleSubmit} noValidate>
        <div className="dlg-head">
          <h2 id="dlgTitle">{mode === "edit" ? "Edit book" : "Add a book"}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="dlg-body">
          <div className="field">
            <label htmlFor="fTitle">Title</label>
            <input
              id="fTitle"
              ref={titleRef}
              type="text"
              maxLength="90"
              autoComplete="off"
              placeholder="Book Name"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="fAuthor">Author</label>
            <input
              id="fAuthor"
              type="text"
              maxLength="70"
              autoComplete="off"
              placeholder="Author Name"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
            />
          </div>

          <fieldset className="field">
            <legend>Where it stands</legend>
            <div className="chipset">
              {STATUSES.map((option) => (
                <label key={option.key}>
                  <input
                    type="radio"
                    name="status"
                    value={option.key}
                    checked={status === option.key}
                    onChange={() => setStatus(option.key)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="field">
            <span className="label" id="ratingLabel">
              Rating
            </span>
            <div className="stars" role="group" aria-labelledby="ratingLabel" id="stars">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={"star" + (value <= rating ? " on" : "")}
                  data-val={value}
                  aria-label={`Set rating to ${value}`}
                  aria-pressed={value === rating}
                  onClick={() => setRating(rating === value ? 0 : value)}
                >
                  ★
                </button>
              ))}
            </div>
            <p className="hint" id="ratingHint">
              {rating
                ? `${rating} of 5 — click the same star to clear it.`
                : "Not rated yet — click a star."}
            </p>
          </div>

          {error && (
            <p className="form-error" id="formError" role="alert">
              {error}
            </p>
          )}
        </div>

        <div className="dlg-foot">
          {mode === "edit" && (
            <button type="button" className="btn btn-danger" id="deleteBtn" onClick={onDelete}>
              Delete book
            </button>
          )}
          <span className="grow"></span>
          <button type="button" className="btn btn-ghost" id="cancelBtn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" id="saveBtn">
            {mode === "edit" ? "Save changes" : "Add book"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
