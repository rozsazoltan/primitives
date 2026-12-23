// @ts-check
import { describe, expect, it } from "vitest";
import { isBookStatus, parseBooks } from "../src/parse.js";

describe("parseBooks (JavaScript variant)", () => {
  it("keeps the known book fields and validates status", () => {
    const books = parseBooks([
      {
        id: "1",
        title: "The Rust Programming Language",
        author: "Steve Klabnik and Carol Nichols",
        status: "reading",
        extra: "ignored",
      },
    ]);

    expect(books).toEqual([
      {
        id: "1",
        title: "The Rust Programming Language",
        author: "Steve Klabnik and Carol Nichols",
        status: "reading",
      },
    ]);
  });

  it("rejects invalid inputs and status values", () => {
    expect(() => parseBooks({})).toThrow("Expected an array of books");
    expect(() =>
      parseBooks([
        { id: "1", title: "Valid", author: "A", status: "queued" },
        { id: "2", title: "Invalid", author: "B", status: "archived" },
      ]),
    ).toThrow("Invalid book at index 1");
    expect(isBookStatus("finished")).toBe(true);
    expect(isBookStatus("archived")).toBe(false);
  });
});
