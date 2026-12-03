// Data and helpers for the shelf.
// Everything here is plain JavaScript — no React — so it is easy to read.

export const STORE_KEY = "shelf.books.v1";

export const STATUSES = [
  { key: "want", label: "Want to read", empty: "Nothing waiting here yet." },
  { key: "reading", label: "Reading", empty: "Nothing on the go right now." },
  { key: "finished", label: "Finished", empty: "No finished books yet." }
];

// Spine colours: cloth bindings, picked from the title so a book keeps its colour.
export const CLOTH = [
  "#7A2F27", "#2B3D5C", "#4E5C34", "#7E5520",
  "#4C2F49", "#27514E", "#6E3B22", "#34393A"
];

// Sample shelf, so the app has something to show on first open.
export const SEED = [
  { title: "Piranesi", author: "Susanna Clarke", status: "finished", rating: 5 },
  { title: "The Dispossessed", author: "Ursula K. Le Guin", status: "reading", rating: 0 },
  { title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", status: "reading", rating: 0 },
  { title: "Middlemarch", author: "George Eliot", status: "reading", rating: 0 },
  { title: "The Overstory", author: "Richard Powers", status: "want", rating: 0 },
  { title: "A Pattern Language", author: "Christopher Alexander", status: "finished", rating: 4 },
  { title: "Invisible Cities", author: "Italo Calvino", status: "finished", rating: 5 },
  { title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", status: "want", rating: 0 },
  { title: "Ways of Seeing", author: "John Berger", status: "want", rating: 0 },
  { title: "The Master and Margarita", author: "Mikhail Bulgakov", status: "want", rating: 0 },
  { title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", status: "want", rating: 0 },
  { title: "The Remains of the Day", author: "Kazuo Ishiguro", status: "finished", rating: 5 },
  { title: "Gödel, Escher, Bach", author: "Douglas Hofstadter", status: "want", rating: 0 },
  { title: "The Warmth of Other Suns", author: "Isabel Wilkerson", status: "finished", rating: 4 }
];

export function uid() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

export function statusLabel(key) {
  const found = STATUSES.find((status) => status.key === key);
  return found ? found.label : key;
}

export function seedBooks() {
  return SEED.map((book) => ({ ...book, id: uid(), added: new Date().toISOString() }));
}

// Read once, when the app starts. Anything malformed falls back to the sample shelf.
export function loadBooks() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return seedBooks();

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return seedBooks();

    return parsed
      .filter((book) => book && typeof book.title === "string" && book.title.trim() !== "")
      .map((book) => ({
        id: typeof book.id === "string" ? book.id : uid(),
        title: String(book.title).slice(0, 90),
        author: typeof book.author === "string" ? book.author.slice(0, 70) : "",
        status: STATUSES.some((status) => status.key === book.status) ? book.status : "want",
        rating: Math.max(0, Math.min(5, parseInt(book.rating, 10) || 0)),
        added: book.added || new Date().toISOString()
      }));
  } catch (error) {
    return seedBooks();
  }
}
