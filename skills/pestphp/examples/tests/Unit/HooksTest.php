<?php

declare(strict_types=1);

$lifecycle = [];

beforeEach(function () use (&$lifecycle) {
    $lifecycle[] = 'beforeEach';
});

afterEach(function () use (&$lifecycle) {
    $lifecycle[] = 'afterEach';
});

it('runs beforeEach before the first test', function () use (&$lifecycle) {
    expect($lifecycle)->toBe(['beforeEach']);
});

it('runs hooks again for each test in the file', function () use (&$lifecycle) {
    expect($lifecycle)->toBe(['beforeEach', 'afterEach', 'beforeEach']);
});
