# Laravel HTTP, validation and security

Use this guide when adding routes, controllers, requests, policies, views or API responses. Check [validation](https://laravel.com/php/docs/validation), [authorization](https://laravel.com/php/docs/authorization) and [CSRF protection](https://laravel.com/php/docs/csrf) separately. A well-formed request can still be unauthorized or forged.

## Routing and controllers

- Keep routes declarative: middleware, groups, prefixes and names in route files; behavior in controllers or handlers.
- Use named routes and constrain scalar IDs. Apply ownership and parent scope in SQL; a numeric route constraint is not authorization.
- Keep controllers thin. Use resource controllers for standard CRUD and single-action controllers for one command/query. Inject dependencies through the method signature.
- Return the correct status: `201` with a resource for creation, `204` for no-content deletes, redirects for HTML forms, `422` for validation, `403` for authorization and `404` for missing records.

```php
Route::middleware('auth')->group(function (): void {
    Route::get('/bookings', [BookingController::class, 'index'])->name('bookings.index');
    Route::post('/bookings', [BookingController::class, 'store'])->name('bookings.store');
    Route::get('/bookings/{id}', [BookingController::class, 'show'])
        ->whereNumber('id')
        ->name('bookings.show');
});
```

If an application uses an API route file, enable it explicitly with the framework's API installer and protect routes with the chosen auth guard/sanctum middleware. Do not expose state-changing routes without authentication and CSRF/API-token protection as appropriate.

## Form Requests and validation

- Put validation and request authorization in Form Requests for write operations and complex queries.
- Use `$request->validated()` rather than `$request->all()`. Normalize input in `prepareForValidation()` only when the normalization is deterministic and safe.
- Prefer specific rules: `required`, `string`, `max:255`, `email`, `exists:...`, `unique:...`, `date`, `after_or_equal:...`, `in:...`, `Rule::in(...)`, `Rule::enum(...)`, `Rule::unique(...)->ignore(...)`. For nested arrays, validate every path (`items.*.sku`).
- Authorize object access in `authorize()` with a policy/gate; never assume a valid `user_id` belongs to the caller.
- Return localized, field-addressable errors. Do not leak database queries or internal IDs in error messages.

```php
final class StoreBookingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'slot_id' => ['required', 'integer', 'min:1', 'max:'.PHP_INT_MAX],
            'user_id' => ['prohibited'],
        ];
    }
}
```

## Authorization

- The [booking example](examples.md) grants every member access to public slots. For restricted rooms, require the relevant gate and include the allowed tenant or membership predicate in the atomic claim. An `exists` rule alone does not grant access.
- Derive the owner from the guard. Use the same scoped query for list and detail. Test a valid ID belonging to another user and a forged `user_id`. Return a consistent `404` when revealing existence would leak information.

## Responses and Blade

- Use API Resources for stable JSON contracts; hide internal columns, format dates explicitly and avoid exposing lazy-loaded models accidentally.
- Use `{{ $value }}` in Blade, which escapes HTML. Use `{!! $value !!}` only for sanitized output from a trusted renderer; never pass raw request input.
- Include `@csrf` in state-changing forms. Keep session, cookie and CSRF middleware active for browser routes.
- Use `@vite`/asset helpers rather than unversioned hard-coded assets; avoid inline scripts with unsanitized server values.
- Return consistent error payloads for APIs (message, errors, request id). In production, hide stack traces and internal exception messages.

## Security checklist

- **Input**: `validated()` selects validated data; it does not reject every unexpected field. Restrict nested array keys and use `prohibited` for disallowed fields.
- **SQL**: use query builder bindings or `?`/named bindings in SQL; never interpolate request values. Map allowed columns explicitly on writes.
- **Files**: validate MIME/extension/size, store outside the public path with generated names, serve through controlled responses; never execute uploaded files.
- **SSRF and outbound requests**: allowlist destinations or validate schemes/hosts before sending user-supplied URLs through the HTTP client; set timeouts and do not follow redirects blindly.
- **Command injection**: prefer framework processes/APIs; if using Symfony Process, pass an argument array, never a shell string containing input.
- **Secrets and configuration**: use env/config, never commit `.env`; avoid logging tokens, passwords or personal data; rotate exposed secrets.
- **Headers and transport**: enable HTTPS, secure cookies, appropriate CSP/HSTS/frame policies; configure trusted proxies/hosts deliberately.
- **Blade/XSS**: keep escaped output, sanitize rich text with a maintained HTML sanitizer if `{!! !!}` is genuinely needed.
- **Rate limiting and abuse**: add named limiters for login, password reset, expensive endpoints and external-call proxies.
