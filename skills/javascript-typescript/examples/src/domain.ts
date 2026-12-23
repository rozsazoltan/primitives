export type BookStatus = "queued" | "reading" | "finished";

export interface Book {
  readonly id: string;
  readonly title: string;
  readonly author: string;
  readonly status: BookStatus;
}

export type SyncState<T> =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "ready"; readonly data: T }
  | { readonly status: "error"; readonly message: string };
