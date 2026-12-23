// @ts-check
/** @typedef {'queued' | 'reading' | 'finished'} BookStatus */
/** @typedef {{ readonly id: string; readonly title: string; readonly author: string; readonly status: BookStatus }} Book */

/** @param {unknown} value @returns {value is BookStatus} */
export function isBookStatus(value) {
  return value === "queued" || value === "reading" || value === "finished";
}

/** @param {unknown} payload @returns {Book[]} */
export function parseBooks(payload) {
  if (!Array.isArray(payload)) throw new Error("Expected an array of books");
  return payload.map((item, index) => {
    if (typeof item !== "object" || item === null)
      throw new Error(`Invalid book at index ${index}`);
    const book = /** @type {Record<string, unknown>} */ (item);
    if (
      typeof book.id !== "string" ||
      typeof book.title !== "string" ||
      typeof book.author !== "string" ||
      !isBookStatus(book.status)
    ) {
      throw new Error(`Invalid book at index ${index}`);
    }
    return {
      id: book.id,
      title: book.title,
      author: book.author,
      status: book.status,
    };
  });
}
