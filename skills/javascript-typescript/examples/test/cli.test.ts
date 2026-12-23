import { describe, expect, it } from "vitest";
import { runCli } from "../src/cli.js";
import type { CliIO, ClientFactory } from "../src/cli.js";
import type { Book } from "../src/domain.js";

const books: Book[] = [
  {
    id: "1",
    title: "The Rust Programming Language",
    author: "Steve Klabnik and Carol Nichols",
    status: "reading",
  },
];

function captureIO(): {
  io: CliIO;
  lines: string[];
  errors: string[];
  exitCodes: number[];
} {
  const lines: string[] = [];
  const errors: string[] = [];
  const exitCodes: number[] = [];
  return {
    lines,
    errors,
    exitCodes,
    io: {
      log: (line) => lines.push(line),
      error: (line) => errors.push(line),
      setExitCode: (code) => exitCodes.push(code),
    },
  };
}

describe("runCli", () => {
  it("prints usage and exits 1 without a base URL", async () => {
    const { io, errors, exitCodes } = captureIO();
    let called = false;
    const factory: ClientFactory = () => {
      called = true;
      return { listBooks: () => Promise.resolve([]) };
    };

    await runCli([], {}, io, factory);

    expect(called).toBe(false);
    expect(errors).toEqual(["Usage: reading-list <base-url>"]);
    expect(exitCodes).toEqual([1]);
  });

  it("prefers the argument and prints formatted books", async () => {
    const { io, lines, exitCodes } = captureIO();
    let received: unknown;
    const factory: ClientFactory = (options) => {
      received = options;
      return { listBooks: () => Promise.resolve(books) };
    };

    await runCli(
      ["https://arg.example"],
      { READING_LIST_URL: "https://env.example" },
      io,
      factory,
    );

    expect(received).toEqual({
      baseUrl: "https://arg.example",
      timeoutMs: 10_000,
    });
    expect(lines).toEqual([
      "reading  The Rust Programming Language — Steve Klabnik and Carol Nichols",
    ]);
    expect(exitCodes).toEqual([]);
  });

  it("uses READING_LIST_URL when no argument is provided", async () => {
    const { io, lines } = captureIO();
    let received: unknown;
    const factory: ClientFactory = (options) => {
      received = options;
      return { listBooks: () => Promise.resolve([]) };
    };

    await runCli([], { READING_LIST_URL: "https://env.example" }, io, factory);

    expect(received).toEqual({
      baseUrl: "https://env.example",
      timeoutMs: 10_000,
    });
    expect(lines).toEqual([]);
  });

  it("reports client failures and exits 1", async () => {
    const { io, lines, errors, exitCodes } = captureIO();
    const factory: ClientFactory = () => ({
      listBooks: () => Promise.reject(new Error("HTTP 503")),
    });

    await runCli(["https://example.test"], {}, io, factory);

    expect(lines).toEqual([]);
    expect(errors).toEqual(["HTTP 503"]);
    expect(exitCodes).toEqual([1]);
  });
});
