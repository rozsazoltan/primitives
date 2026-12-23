import type { Book, BookStatus } from "./domain.js";

export function isBookStatus(value: unknown): value is BookStatus {
  return value === "queued" || value === "reading" || value === "finished";
}

export function isBook(value: unknown): value is Book {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    typeof item.author === "string" &&
    isBookStatus(item.status)
  );
}

export function parseBooks(payload: unknown): Book[] {
  if (!Array.isArray(payload)) {
    throw new Error("Expected an array of books");
  }
  const books: Book[] = [];
  for (const [index, item] of payload.entries()) {
    if (!isBook(item)) {
      throw new Error(`Invalid book at index ${index}`);
    }
    books.push(item);
  }
  return books;
}
