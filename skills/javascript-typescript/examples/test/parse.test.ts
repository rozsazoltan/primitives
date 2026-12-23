import { describe, expect, it } from "vitest";
import { parseBooks } from "../src/parse.js";

describe("parseBooks", () => {
  it("rejects a non-array payload", () => {
    expect(() => parseBooks({})).toThrow("Expected an array of books");
  });

  it("rejects an invalid status with the item index", () => {
    expect(() =>
      parseBooks([
        { id: "1", title: "Valid", author: "A", status: "queued" },
        { id: "2", title: "Invalid", author: "B", status: "archived" },
      ]),
    ).toThrow("Invalid book at index 1");
  });
});
