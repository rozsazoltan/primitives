#!/usr/bin/env node
import { pathToFileURL } from "node:url";
import { createReadingListClient } from "./client.js";
import type { ReadingListClient, ReadingListClientOptions } from "./client.js";

export interface CliIO {
  readonly log: (line: string) => void;
  readonly error: (line: string) => void;
  readonly setExitCode: (code: number) => void;
}

export type ClientFactory = (
  options: ReadingListClientOptions,
) => ReadingListClient;

const defaultIO: CliIO = {
  log: (line) => console.log(line),
  error: (line) => console.error(line),
  setExitCode: (code) => {
    process.exitCode = code;
  },
};

export async function runCli(
  args: readonly string[],
  env: Readonly<Record<string, string | undefined>>,
  io: CliIO = defaultIO,
  makeClient: ClientFactory = createReadingListClient,
): Promise<void> {
  const baseUrl = args[0] ?? env["READING_LIST_URL"];
  if (!baseUrl) {
    io.error("Usage: reading-list <base-url>");
    io.setExitCode(1);
    return;
  }
  const client = makeClient({ baseUrl, timeoutMs: 10_000 });
  try {
    const books = await client.listBooks();
    for (const book of books) {
      io.log(`${book.status.padEnd(8)} ${book.title} — ${book.author}`);
    }
  } catch (error) {
    io.error(error instanceof Error ? error.message : String(error));
    io.setExitCode(1);
  }
}

const entryPath = process.argv[1];
if (
  entryPath !== undefined &&
  import.meta.url === pathToFileURL(entryPath).href
) {
  await runCli(process.argv.slice(2), process.env);
}
