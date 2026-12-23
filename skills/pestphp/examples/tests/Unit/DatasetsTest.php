<?php

declare(strict_types=1);

dataset('normalized names', [
    'trims whitespace' => ['  Pest  ', 'pest'],
    'lowercases text' => ['Laravel', 'laravel'],
]);

it('normalizes a name', function (string $input, string $expected) {
    expect(strtolower(trim($input)))->toBe($expected);
})->with('normalized names');
