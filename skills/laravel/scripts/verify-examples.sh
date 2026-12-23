#!/usr/bin/env bash
set -euo pipefail

usage() {
    cat <<'EOF'
Verify the Laravel example overlay without installing dependencies.

Usage:
  verify-examples.sh [--app /path/to/disposable-laravel-13-app]

Without --app, run static checks only: required overlay files, PHP syntax and
relative Markdown links. With --app, copy that disposable application to a
fresh temporary directory, overlay the example files there, and run route,
scheduler, Pint (when present) and Pest checks with SQLite :memory: settings.
The supplied application and installed skill are never written to.
EOF
}

guard_overlay_targets() {
    local root="$1"
    local directory target link

    for directory in app config database routes tests; do
        target="$root/$directory"

        if [[ -L "$target" ]]; then
            echo "Refusing symlink overlay target: $directory" >&2
            return 1
        fi

        if [[ -e "$target" && ! -d "$target" ]]; then
            echo "Refusing non-directory overlay target: $directory" >&2
            return 1
        fi

        if [[ -d "$target" ]]; then
            link="$(find "$target" -type l -print -quit)"
            if [[ -n "$link" ]]; then
                echo "Refusing symlink inside overlay target: ${link#"$root"/}" >&2
                return 1
            fi
        fi
    done
}

app_path=""
while (($#)); do
    case "$1" in
        --app)
            if (($# < 2)); then
                echo "--app requires a path" >&2
                exit 2
            fi
            app_path="$2"
            shift 2
            ;;
        -h|--help)
            usage
            exit 0
            ;;
        *)
            echo "Unknown argument: $1" >&2
            usage >&2
            exit 2
            ;;
    esac
done

if ! command -v php >/dev/null 2>&1; then
    echo "php is required for verification" >&2
    exit 2
fi

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
skill_dir="$(cd -- "$script_dir/.." && pwd -P)"
examples_dir="$skill_dir/examples"

required_files=(
    examples/README.md
    examples/app/Actions/ImportRoomSlots.php
    examples/app/Actions/ReleaseQuarantinedBooking.php
    examples/app/Actions/ReserveSlot.php
    examples/app/Http/Controllers/BookingController.php
    examples/app/Http/Requests/StoreBookingRequest.php
    examples/app/Jobs/SendBookingConfirmation.php
    examples/config/services.php
    examples/database/migrations/2026_12_22_000001_create_room_slots.php
    examples/database/queries/booking_outbox_health.sql
    examples/routes/console.php
    examples/routes/web.php
    examples/tests/Feature/BookingRollbackTest.php
    examples/tests/Feature/BookingTest.php
    examples/tests/Feature/ImportRoomSlotsTest.php
    examples/tests/Feature/QueryPlanTest.php
    scripts/verify-examples.sh
)

failed=0
for relative in "${required_files[@]}"; do
    if [[ ! -f "$skill_dir/$relative" ]]; then
        echo "Missing required file: $relative" >&2
        failed=1
    fi
done

while IFS= read -r -d '' file; do
    if ! php -l "$file" >/dev/null; then
        echo "PHP syntax check failed: ${file#"$skill_dir"/}" >&2
        failed=1
    fi
done < <(find "$examples_dir" "$script_dir" -type f -name '*.php' -print0 | sort -z)

if ! SKILL_DIR="$skill_dir" php <<'PHP'
<?php

declare(strict_types=1);

$root = rtrim((string) getenv('SKILL_DIR'), '/');
$documents = [
    $root.'/SKILL.md',
    $root.'/references/examples.md',
    $root.'/examples/README.md',
];
$failed = false;

foreach ($documents as $document) {
    $contents = file_get_contents($document);
    if ($contents === false) {
        fwrite(STDERR, "Cannot read {$document}\n");
        $failed = true;
        continue;
    }

    preg_match_all('/\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/', $contents, $matches);
    foreach ($matches[1] as $target) {
        if (preg_match('/^(?:https?:|mailto:|#)/i', $target)) {
            continue;
        }
        $path = rawurldecode(explode('#', $target, 2)[0]);
        if ($path === '') {
            continue;
        }
        $resolved = str_starts_with($path, '/') ? $path : dirname($document).'/'.$path;
        if (! file_exists($resolved)) {
            fwrite(STDERR, "Broken link in {$document}: {$target}\n");
            $failed = true;
        }
    }
}

exit($failed ? 1 : 0);
PHP
then
    failed=1
fi

if ((failed != 0)); then
    echo "Static verification failed." >&2
    exit 1
fi

if [[ -z "$app_path" ]]; then
    echo "Static checks passed (required files, PHP syntax, Markdown links)."
    echo "Pass --app <disposable-laravel-13-app> for isolated route, scheduler, Pint and Pest checks."
    exit 0
fi

if [[ -n "$app_path" ]]; then
    while [[ "$app_path" != "/" && "$app_path" == */ ]]; do
        app_path="${app_path%/}"
    done
    if [[ -L "$app_path" ]]; then
        echo "Refusing symlink application directory: $app_path" >&2
        exit 2
    fi
fi

if [[ ! -d "$app_path" ]]; then
    echo "Application directory not found: $app_path" >&2
    exit 2
fi

app_path="$(cd -- "$app_path" && pwd -P)"
for required in artisan composer.json vendor/autoload.php vendor/bin/pest; do
    if [[ ! -e "$app_path/$required" ]]; then
        echo "Disposable application is missing $required; no dependencies will be installed." >&2
        exit 2
    fi
done

tmp_root="${TMPDIR:-/tmp}"
tmp_root="${tmp_root%/}"
if [[ ! -d "$tmp_root" || ! -w "$tmp_root" ]]; then
    echo "Temporary directory is not writable: $tmp_root" >&2
    exit 2
fi

scratch="$(mktemp -d "$tmp_root/laravel-examples-verify.XXXXXX")"
cleanup() {
    if [[ -n "${scratch:-}" && "$scratch" == "$tmp_root"/laravel-examples-verify.* ]]; then
        rm -rf -- "$scratch"
    fi
}
trap cleanup EXIT

cp -a "$app_path/." "$scratch/"

if ! guard_overlay_targets "$scratch"; then
    exit 2
fi

if [[ -f "$scratch/bootstrap/cache/config.php" ]]; then
    rm -f -- "$scratch/bootstrap/cache/config.php"
fi
for route_cache in "$scratch/bootstrap/cache/routes-"*.php; do
    if [[ -e "$route_cache" ]]; then
        rm -f -- "$route_cache"
    fi
done

for directory in app config database routes tests; do
    if [[ ! -d "$examples_dir/$directory" ]]; then
        echo "Overlay directory not found: examples/$directory" >&2
        exit 1
    fi
    mkdir -p -- "$scratch/$directory"
    cp -a "$examples_dir/$directory/." "$scratch/$directory/"
done

app_key="$(php -r 'echo "base64:".base64_encode(random_bytes(32));')"

cat > "$scratch/.env" <<ENV
APP_ENV=testing
APP_KEY=$app_key
DB_CONNECTION=sqlite
DB_DATABASE=:memory:
DB_URL=
CACHE_STORE=array
SESSION_DRIVER=array
QUEUE_CONNECTION=sync
MAIL_MAILER=array
ENV
cp -- "$scratch/.env" "$scratch/.env.testing"

cat > "$scratch/phpunit.verify.xml" <<XML
<?xml version="1.0" encoding="UTF-8"?>
<phpunit xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:noNamespaceSchemaLocation="vendor/phpunit/phpunit/phpunit.xsd"
         bootstrap="vendor/autoload.php"
         colors="false"
         recordTestRunHistory="false">
    <testsuites>
        <testsuite name="Feature">
            <directory>tests/Feature</directory>
        </testsuite>
    </testsuites>
    <php>
        <env name="APP_ENV" value="testing" force="true"/>
        <env name="APP_KEY" value="$app_key" force="true"/>
        <env name="DB_CONNECTION" value="sqlite" force="true"/>
        <env name="DB_DATABASE" value=":memory:" force="true"/>
        <env name="DB_URL" value="" force="true"/>
        <env name="CACHE_STORE" value="array" force="true"/>
        <env name="SESSION_DRIVER" value="array" force="true"/>
        <env name="QUEUE_CONNECTION" value="sync" force="true"/>
        <env name="MAIL_MAILER" value="array" force="true"/>
        <env name="BROADCAST_CONNECTION" value="null" force="true"/>
    </php>
</phpunit>
XML

run_laravel() {
    env \
        APP_ENV=testing \
        APP_KEY="$app_key" \
        DB_CONNECTION=sqlite \
        DB_DATABASE=:memory: \
        DB_URL= \
        CACHE_STORE=array \
        SESSION_DRIVER=array \
        QUEUE_CONNECTION=sync \
        MAIL_MAILER=array \
        BROADCAST_CONNECTION=null \
        "$@"
}

echo "== route registration =="
(cd "$scratch" && run_laravel php artisan route:list --path=bookings --no-ansi)

echo "== schedule registration =="
(cd "$scratch" && run_laravel php artisan schedule:list --no-ansi)

echo "== Pint =="
if [[ -f "$scratch/vendor/bin/pint" ]]; then
    (cd "$scratch" && php vendor/bin/pint --test \
        app/Actions/ImportRoomSlots.php \
        app/Actions/ReleaseQuarantinedBooking.php \
        app/Actions/ReserveSlot.php \
        app/Http/Controllers/BookingController.php \
        app/Http/Requests/StoreBookingRequest.php \
        app/Jobs/SendBookingConfirmation.php \
        config/services.php \
        database/migrations/2026_12_22_000001_create_room_slots.php \
        routes/console.php \
        routes/web.php \
        tests/Feature/BookingRollbackTest.php \
        tests/Feature/BookingTest.php \
        tests/Feature/ImportRoomSlotsTest.php \
        tests/Feature/QueryPlanTest.php)
else
    echo "SKIP Pint: vendor/bin/pint is not installed in the supplied application."
fi

echo "== Pest =="
(cd "$scratch" && run_laravel php vendor/bin/pest \
    --configuration phpunit.verify.xml \
    --colors=never \
    --display-warnings \
    --display-deprecations \
    --display-phpunit-deprecations \
    tests/Feature/BookingTest.php \
    tests/Feature/BookingRollbackTest.php \
    tests/Feature/ImportRoomSlotsTest.php \
    tests/Feature/QueryPlanTest.php)

echo "Verification passed; scratch directory cleaned up."
