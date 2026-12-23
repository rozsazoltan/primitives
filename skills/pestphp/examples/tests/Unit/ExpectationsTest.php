<?php

declare(strict_types=1);

test('chains value expectations', function () {
    $payload = ['name' => 'Pest', 'versions' => [4, 5]];

    expect($payload)
        ->toBeArray()
        ->toHaveKey('name')
        ->toMatchArray(['name' => 'Pest']);

    expect($payload['versions'])
        ->toHaveCount(2)
        ->toContain(5)
        ->not->toContain(3);
});

test('distinguishes strict identity from equal values', function () {
    expect(1)
        ->toBe(1)
        ->not->toBe('1');

    expect('1')->toEqual(1);
});
