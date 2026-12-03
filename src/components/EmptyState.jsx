// The message used when there are no books, or no search results.
export default function EmptyState({ title, body, actionLabel, onAction }) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      <p>{body}</p>
      <button type="button" className="btn btn-primary" data-action="add" onClick={onAction}>
        {actionLabel}
      </button>
    </div>
  );
}
