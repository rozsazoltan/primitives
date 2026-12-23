<?php

declare(strict_types=1);

function parsePositiveInt(string $value): int
{
    if (! ctype_digit($value) || (int) $value < 1) {
        throw new InvalidArgumentException('Value must be a positive integer.');
    }

    return (int) $value;
}

it('throws for an invalid positive integer', function () {
    parsePositiveInt('0');
})->throws(InvalidArgumentException::class, 'Value must be a positive integer.');

it('reports the same exception through the expectation API', function () {
    expect(fn () => parsePositiveInt('abc'))
        ->toThrow(InvalidArgumentException::class, 'Value must be a positive integer.');
});
