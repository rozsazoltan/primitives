# Stack Overflow Question 78335108 — Answers

- Question ID: 78335108
- Question title: Is it possible to implement the AuthState TypeScript Interface in the react-oidc-context Node module for Next.js testing purposes?
- Question URL: https://stackoverflow.com/questions/78335108/is-it-possible-to-implement-the-authstate-typescript-interface-in-the-react-oidc
- Question author: Brian
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 78377370
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/78335108/is-it-possible-to-implement-the-authstate-typescript-interface-in-the-react-oidc/78377370#78377370
- Question author: Brian

### Answer Markdown

- [Vi Functions](https://vitest.dev/api/vi) - Vitest Docs
- [Mock Functions](https://vitest.dev/api/mock) - Vitest Docs

[`vi.mock()`](https://vitest.dev/api/vi.html#vi-mock) is used for mocking modules, functions, or objects during tests, allowing you to control their behavior and simulate different scenarios.

```
import { it, vi } from 'vitest';
import { useAuth as useOidcAuth } from 'react-oidc-context';

vi.mock('react-oidc-context', () => {
  return {
    // It doesn't matter if you renamed it to useOidcAuth upon import, the original one needs to be mocked.
    useAuth: () => ({ 
      isLoading: false,
      isAuthenticated: true,
    }),
  };
});

it('user is authenticated', () => {
  const auth = useOidcAuth();
  expect(auth.isAuthenticated).toBeTruthy();
});
```
